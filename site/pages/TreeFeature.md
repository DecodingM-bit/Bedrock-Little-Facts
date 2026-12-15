## Tree Distrubtion:

- tree_feature – defines a tree's trunk and canopy.
- aggregate_feature – attempts multiple features in sequence.
- weighted_random_feature – selects between features using weights.
- scatter_feature – distributes feature placements.

```json
{
    "format_version": "1.13.0",

    "minecraft:aggregate_feature": {
        "description": {
            "identifier": "wiki:village_center"
        },

        "features": ["wiki:village_center_well", "wiki:village_center_grass_path"],
        "early_out": "first_failure"  // "none" "first_failure"
    }
}
```
- 
