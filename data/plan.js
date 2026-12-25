// The published weekly plan shown on food.alkor.dev (Today view; also the "Example" week).
// Plain JSON. Public: only the plan and the plan targets belong here, never what was eaten or body data.
// template: the plan for a normal week (Monday..Sunday x Morning/Afternoon/Night).
// weeks: optional overrides for a specific week: {"start": "YYYY-MM-DD" (a Monday), "days": {...same shape as template...}}.
// previous: templates published before. A saved meal that still equals one of them was never changed by the visitor, so it
//   moves on to the new template by itself. Before you change the template, copy it here as it is, then set "updated"
//   (a date, or date.2, date.3 for more than one change on a day).
// targets: kcal per day and the protein/carbs/fat split in percent of kcal; null = not set (the Today view hides them).
const PLAN = {
  "updated": "2026-12-25",
  "targets": {
    "kcal": 2250,
    "protein_pct": 18,
    "carbs_pct": 54,
    "fat_pct": 28
  },
  "template": {
    "Monday": {
      "Morning": [
        "combo:combo_skyr_apple_peach",
        "almonds",
        "sante_granola"
      ],
      "Afternoon": [
        "boiled_egg",
        "boiled_egg",
        "boiled_egg",
        "cheese_toast",
        "ham_toast",
        "paprika",
        "corn_canned",
        "apple"
      ],
      "Night": [
        "combo:combo_spaghetti_chicken",
        "cucumber_slice@2",
        "cherry_tomatoes",
        "avocado",
        "mozzarella"
      ]
    },
    "Tuesday": {
      "Morning": [
        "combo:combo_cereal_banana",
        "almonds"
      ],
      "Afternoon": [
        "combo:combo_salmon_potato_broccoli",
        "putka_bread",
        "apple",
        "putka_bread"
      ],
      "Night": [
        "combo:combo_spaghetti_chicken",
        "cucumber_slice@2",
        "cherry_tomatoes",
        "mozzarella",
        "avocado"
      ]
    },
    "Wednesday": {
      "Morning": [
        "combo:combo_cottage_berries",
        "toast_multigrain",
        "banana",
        "kiwi"
      ],
      "Afternoon": [
        "chicken_breast",
        "boiled_potatoes@150g",
        "cucumber_slice@1",
        "tomato",
        "putka_bread",
        "apple",
        "avocado"
      ],
      "Night": [
        "combo:combo_fish_rice",
        "olive",
        "paprika@half",
        "cherry_tomatoes",
        "avocado",
        "dark_chocolate"
      ]
    },
    "Thursday": {
      "Morning": [
        "combo:combo_mango_kaki",
        "sante_granola_nut"
      ],
      "Afternoon": [
        "padthai_fried_rice_chicken",
        "banana",
        "almonds"
      ],
      "Night": [
        "combo:combo_fish_rice",
        "cucumber_slice@2",
        "tomato",
        "olive",
        "avocado"
      ]
    },
    "Friday": {
      "Morning": [
        "combo:combo_oats_apple",
        "blueberries@50g",
        "kiwi"
      ],
      "Afternoon": [
        "combo:combo_omelette_beans",
        "toast_rye_wholegrain",
        "apple"
      ],
      "Night": [
        "combo:combo_pork_potatoes",
        "dark_chocolate",
        "cucumber_slice@2"
      ]
    },
    "Saturday": {
      "Morning": [
        "combo:combo_cottage_peach",
        "toast_rye_wholegrain",
        "almonds"
      ],
      "Afternoon": [
        "combo:combo_chicken_rice_broccoli",
        "cherry_tomatoes",
        "pear",
        "putka_bread@2"
      ],
      "Night": [
        "shawarma",
        "salad",
        "avocado"
      ]
    },
    "Sunday": {
      "Morning": [
        "combo:combo_nesquik_banana",
        "almonds"
      ],
      "Afternoon": [
        "combo:combo_omelet_veg",
        "ham_cheese_toast",
        "tomato",
        "apple",
        "toast_rye_wholegrain",
        "kiwi"
      ],
      "Night": [
        "combo:combo_buckwheat_friedchicken",
        "cucumber_slice@2",
        "paprika@half",
        "olive",
        "avocado",
        "mozzarella"
      ]
    }
  },
  "weeks": [],
  "previous": [
    {"Monday":{"Morning":["combo:combo_milk_oats","pear","blueberries@50g","apple"],"Afternoon":["boiled_egg","boiled_egg","boiled_egg","cheese_toast","ham_toast","radish","radish","radish","radish","radish"],"Night":["spagetti","fried_chicken","cucumber_slice@2","radish@3"]},"Tuesday":{"Morning":["alpro_skyr_vanilla","pear","blueberries@50g","apple","walnuts"],"Afternoon":["padthai_fried_rice_chicken"],"Night":["spagetti","fried_chicken","cucumber_slice@2","radish@3"]},"Wednesday":{"Morning":["combo:combo_milk_oats","pear","blueberries@50g","apple"],"Afternoon":["boiled_egg","boiled_egg","boiled_egg","salami_toast","cucumber_slice","heinz_beans"],"Night":["rice","fish","olive","paprika@half","radish@2"]},"Thursday":{"Morning":["banana","sante_granola","whole_milk@200ml"],"Afternoon":["egg_omelette","corn","heinz_beans","paprika"],"Night":["rice","fish","olive","cucumber_slice@2","radish@3"]},"Friday":{"Morning":["serek_wiejski_hp","pear","blueberries@50g","cashews"],"Afternoon":["boiled_egg","boiled_egg","boiled_egg","cheese_toast","ham_toast","paprika"],"Night":["shawarma","pizza"]},"Saturday":{"Morning":["combo:combo_milk_oats","pear","blueberries@50g","apple"],"Afternoon":["egg_omelette","corn","heinz_beans","ham_cheese_toast"],"Night":["buckwheat","fried_chicken","paprika@half","radish@2"]},"Sunday":{"Morning":["banana","nesquik_cereal","whole_milk@200ml"],"Afternoon":["boiled_egg","boiled_egg","boiled_egg","cucumber_slice","heinz_beans","cheese_toast","ham_toast"],"Night":["buckwheat","fried_chicken","cucumber_slice@2","radish@3"]}},
    {"Monday":{"Morning":["combo:combo_skyr_berries","banana","almonds","kiwi"],"Afternoon":["combo:combo_omelette_spinach","heinz_beans","cucumber_slice@1","toast_rye_wholegrain"],"Night":["combo:combo_turkey_buckwheat","cucumber_slice@1","radish@5","avocado","kefir"]},"Tuesday":{"Morning":["combo:combo_oats_apple","pear","blueberries@50g","kefir"],"Afternoon":["combo:combo_tuna_salad","putka_bread@2","hummus","orange"],"Night":["combo:combo_shrimp_pasta","mozzarella","avocado","lettuce","olive"]},"Wednesday":{"Morning":["combo:combo_cottage_berries","persimmon","toast_multigrain","kiwi"],"Afternoon":["combo:combo_shakshuka","hummus","kefir","orange"],"Night":["combo:combo_salmon_potato_broccoli","green_peas","avocado","cashews","plum"]},"Thursday":{"Morning":["combo:combo_greek_banana_kiwi","sante_granola_nut","raspberries"],"Afternoon":["combo:combo_turkey_wrap","paprika","corn","apple","orange"],"Night":["combo:combo_fish_couscous","olive","radish@3","parmesan","dark_chocolate"]},"Friday":{"Morning":["combo:combo_millet_mango","walnuts@15g"],"Afternoon":["combo:combo_omelette_mushroom","heinz_beans","cherry_tomatoes"],"Night":["pizza","pizza","salad","orange"]},"Saturday":{"Morning":["combo:combo_cottage_pear","raspberries","toast_rye_wholegrain","banana"],"Afternoon":["combo:combo_lentil_stew","boiled_egg@2","putka_bread@2","orange","kefir"],"Night":["combo:combo_steak_sweet_potato","lettuce","cherry_tomatoes","mozzarella","olive_green","dark_chocolate"]},"Sunday":{"Morning":["combo:combo_fruit_yogurt","sante_granola","almonds"],"Afternoon":["combo:combo_avocado_egg_toast","heinz_beans","cucumber_slice@1","apple"],"Night":["combo:combo_chicken_quinoa","radish@3","carrot","hummus","kefir"]}},
    {"Monday":{"Morning":["combo:combo_skyr_berries","banana","almonds","kiwi"],"Afternoon":["combo:combo_chicken_rice","avocado","orange"],"Night":["combo:combo_turkey_buckwheat","cucumber_slice@1","radish@5","avocado","kefir"]},"Tuesday":{"Morning":["combo:combo_oats_apple","pear","blueberries@50g","kefir"],"Afternoon":["combo:combo_chickpea_quinoa","putka_bread","orange"],"Night":["combo:combo_shrimp_pasta","mozzarella","avocado","lettuce","olive"]},"Wednesday":{"Morning":["combo:combo_cottage_berries","persimmon","toast_multigrain","kiwi"],"Afternoon":["combo:combo_omelette_spinach","putka_bread","orange","kefir"],"Night":["combo:combo_salmon_potato_broccoli","green_peas","avocado","cashews","plum"]},"Thursday":{"Morning":["combo:combo_greek_banana_kiwi","sante_granola_nut","raspberries"],"Afternoon":["combo:combo_turkey_wrap","paprika","corn","apple","orange"],"Night":["combo:combo_fish_couscous","olive","radish@3","parmesan","dark_chocolate"]},"Friday":{"Morning":["combo:combo_millet_mango","walnuts@15g"],"Afternoon":["combo:combo_tuna_potato","putka_bread@2","hummus","apple"],"Night":["pizza","pizza","salad","orange"]},"Saturday":{"Morning":["combo:combo_cottage_pear","raspberries","toast_rye_wholegrain","banana"],"Afternoon":["combo:combo_lentil_stew","putka_bread@2","avocado","hummus","orange","kefir"],"Night":["combo:combo_steak_sweet_potato","lettuce","cherry_tomatoes","mozzarella","olive_green","dark_chocolate"]},"Sunday":{"Morning":["combo:combo_fruit_yogurt","sante_granola","almonds"],"Afternoon":["combo:combo_pasta_mozzarella","avocado","putka_bread","apple","cashews"],"Night":["combo:combo_chicken_quinoa","radish@3","carrot","hummus","kefir"]}},
    {"Monday":{"Morning":["combo:combo_skyr_berries","banana","almonds","kiwi"],"Afternoon":["boiled_egg","boiled_egg","boiled_egg","cheese_toast","ham_toast","paprika","corn_canned","orange"],"Night":["combo:combo_spaghetti_chicken","cucumber_slice@2","radish@3","kefir"]},"Tuesday":{"Morning":["combo:combo_oats_apple","pear","blueberries@50g","kefir"],"Afternoon":["combo:combo_chicken_soup","ham_cheese_toast","apple"],"Night":["combo:combo_buckwheat_friedchicken","cucumber_slice@2","radish@3","avocado","kefir"]},"Wednesday":{"Morning":["combo:combo_cottage_berries","persimmon","toast_multigrain","kiwi"],"Afternoon":["combo:combo_tomato_soup","chicken_breast","boiled_potatoes@150g","cucumber_slice@1","putka_bread","orange"],"Night":["combo:combo_fish_rice","olive","paprika@half","radish@2","avocado"]},"Thursday":{"Morning":["combo:combo_greek_banana_kiwi","sante_granola_nut","raspberries"],"Afternoon":["padthai_fried_rice_chicken","orange"],"Night":["combo:combo_pork_potatoes","kefir","dark_chocolate"]},"Friday":{"Morning":["combo:combo_millet_mango","walnuts@15g"],"Afternoon":["combo:combo_omelette_beans","toast_rye_wholegrain"],"Night":["shawarma","pizza","cherry_tomatoes"]},"Saturday":{"Morning":["combo:combo_cottage_pear","raspberries","toast_rye_wholegrain","banana"],"Afternoon":["combo:combo_borscht","pork_chop","putka_bread@2","apple","kefir"],"Night":["combo:combo_rice_friedchicken","cucumber_slice@2","paprika@half","olive"]},"Sunday":{"Morning":["combo:combo_fruit_yogurt","sante_granola","almonds"],"Afternoon":["combo:combo_mushroom_soup","spagetti","cherry_tomatoes","apple"],"Night":["combo:combo_fish_rice","cucumber_slice@2","tomato","olive","kefir"]}},
    {"Monday":{"Morning":["combo:combo_skyr_berries","banana","almonds","kiwi"],"Afternoon":["boiled_egg","boiled_egg","boiled_egg","cheese_toast","ham_toast","paprika","corn_canned","orange"],"Night":["combo:combo_spaghetti_chicken","cucumber_slice@2","cherry_tomatoes","kefir"]},"Tuesday":{"Morning":["combo:combo_oats_apple","pear","blueberries@50g","kefir"],"Afternoon":["combo:combo_chicken_soup","ham_cheese_toast","apple"],"Night":["combo:combo_buckwheat_friedchicken","cucumber_slice@2","cherry_tomatoes","avocado","kefir"]},"Wednesday":{"Morning":["combo:combo_cottage_berries","persimmon","toast_multigrain","kiwi"],"Afternoon":["combo:combo_tomato_soup","chicken_breast","boiled_potatoes@150g","cucumber_slice@1","putka_bread","orange"],"Night":["combo:combo_fish_rice","olive","paprika@half","cherry_tomatoes","avocado"]},"Thursday":{"Morning":["combo:combo_greek_banana_kiwi","sante_granola_nut","raspberries"],"Afternoon":["padthai_fried_rice_chicken","orange"],"Night":["combo:combo_pork_potatoes","kefir","dark_chocolate"]},"Friday":{"Morning":["combo:combo_millet_mango","walnuts@15g"],"Afternoon":["combo:combo_omelette_beans","toast_rye_wholegrain"],"Night":["shawarma","salad","kefir"]},"Saturday":{"Morning":["combo:combo_cottage_pear","raspberries","toast_rye_wholegrain","banana"],"Afternoon":["combo:combo_borscht","pork_chop","putka_bread@2","apple"],"Night":["combo:combo_rice_friedchicken","cucumber_slice@2","paprika@half","olive"]},"Sunday":{"Morning":["combo:combo_fruit_yogurt","sante_granola","almonds"],"Afternoon":["combo:combo_mushroom_soup","spagetti","cherry_tomatoes","apple"],"Night":["combo:combo_fish_rice","cucumber_slice@2","tomato","olive","kefir"]}}
  ]
};
