<?php
/**
 * Rate-limit helpers for gemini.php.
 *
 * Kept in their own file so they can be tested from the command line.
 * Opening this file in a browser does nothing (it only defines functions).
 */

if(PHP_SAPI !== 'cli' && realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === realpath(__FILE__)){
    http_response_code(404);
    exit;
}

/**
 * The visitor's address, in a way a visitor can't fake.
 *
 * REMOTE_ADDR is the address the server actually received the request from.
 * Headers such as X-Forwarded-For are written by the client, so a script can
 * send a new value on every request and get a fresh rate-limit bucket each
 * time. They are only trusted when REMOTE_ADDR is a local/private address,
 * i.e. the request came through a proxy on the server itself (for example nginx
 * in front of Apache). In that case we take X-Real-IP, or the LAST entry of
 * X-Forwarded-For: that is the one the local proxy appended, not the client.
 */
function rl_client_ip(array $server){
    $remote = trim((string)($server['REMOTE_ADDR'] ?? ''));
    if($remote === '' || !filter_var($remote, FILTER_VALIDATE_IP)){
        return 'unknown';
    }

    $isPublic = filter_var($remote, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE);
    if($isPublic){
        return $remote;
    }

    $realIp = trim((string)($server['HTTP_X_REAL_IP'] ?? ''));
    if($realIp !== '' && filter_var($realIp, FILTER_VALIDATE_IP)){
        return $realIp;
    }

    $forwarded = (string)($server['HTTP_X_FORWARDED_FOR'] ?? '');
    if($forwarded !== ''){
        $parts = array_map('trim', explode(',', $forwarded));
        $last = end($parts);
        if($last !== false && filter_var($last, FILTER_VALIDATE_IP)){
            return $last;
        }
    }

    return $remote;
}

/**
 * Sliding-window counter stored in one file, safe against parallel requests.
 *
 * Returns true and records the hit when under $max hits in the last
 * $windowSecs seconds; returns false (and records nothing) when over.
 * Returns null when the file can't be opened or locked, so the caller can
 * refuse the request instead of running without a limit.
 */
function rl_hit($file, $max, $windowSecs, $now){
    $fh = @fopen($file, 'c+');
    if($fh === false){
        return null;
    }
    if(!flock($fh, LOCK_EX)){
        fclose($fh);
        return null;
    }

    $raw = stream_get_contents($fh);
    $hits = json_decode($raw === false ? '' : $raw, true);
    if(!is_array($hits)){
        $hits = [];
    }
    $hits = array_values(array_filter($hits, function($ts) use ($now, $windowSecs){
        return is_numeric($ts) && ($now - $ts) < $windowSecs;
    }));

    $allowed = count($hits) < $max;
    if($allowed){
        $hits[] = $now;
    }

    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($hits));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);

    return $allowed;
}

/**
 * Now and then, delete counter files nobody has touched for 2 days,
 * so the folder doesn't grow forever.
 */
function rl_cleanup($dir, $now){
    foreach((array)glob($dir . '/*.json') as $file){
        $mtime = @filemtime($file);
        if($mtime !== false && ($now - $mtime) > 2 * 86400){
            @unlink($file);
        }
    }
}
