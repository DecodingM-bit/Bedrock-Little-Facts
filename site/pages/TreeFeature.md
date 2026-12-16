## Tree Distrubtion:

- tree_feature – defines a tree's trunk and canopy.
- aggregate_feature – attempts multiple features in sequence.
- weighted_random_feature – selects between features using weights.
- scatter_feature – distributes feature placements.

### Aggregate Feature
`"none"`- Attempt to place each feature (default)
`"first_success"`- Stop placing features once the first successful placement occurs
`"first_failure"` - Stop placing features once the first failed placement occurs
```json
{
    "format_version": "1.13.0",
    "minecraft:aggregate_feature": {
        "description": {  "identifier": "wiki:village_center"  },
        "features": ["wiki:village_center_well", "wiki:village_center_grass_path"],
        "early_out": "first_failure"  // "none" "first_failure"
} }
```
### Snap-to-Surface Features
<details> 

Begin in air
```json
{
    "format_version": "1.16.0",
    "minecraft:snap_to_surface_feature": {
        "description": {  "identifier": "wiki:underground_silas_plant_snap"  },
        "feature_to_snap": "wiki:underground_silas_plant",
        "surface": "floor", // "ceiling"
        "vertical_search_range": 12
    } }
```
</details>

### Weighted Random Feature 
```json
{
    "format_version": "1.13.0",
    "minecraft:weighted_random_feature": {
        "description": {  "identifier": "wiki:gelatin    },
        "features": [
            ["wiki:gelatin_green", 3],
            ["wiki:gelatin_red", 3],
            ["wiki:gelatin_blue", 2],
            ["wiki:gelatin_purple", 1]
        ]  } }
```
### Scatter Feature 
```json
{
  "format_version": "1.21.60",
  "minecraft:scatter_feature": {
    "description": {
      "identifier": "mc:deco_snow_layer_feature"
    },
    "places_feature": "minecraft:random_dry_grass_block_feature",
    "distribution": {
      "iterations": 64,
      "x": {
        "distribution": "triangle", // "fixed_grid" "uniform"
        "extent": [ -7, 7 ]  },
      "y": { "distribution": "triangle",
        "extent": [ -3, 3 ]  },
      "z": {  "distribution": "triangle",
        "extent": [ -7, 7 ] }
    } }}
```
By wiki
```json
{
    "format_version": "1.13.0",

    "minecraft:scatter_feature": {
        "description": {  "identifier": "wiki:flower_patch"
        },
        "places_feature": "wiki:flowers",
        "scatter_chance": {   "numerator": 2,  "denominator": 3  },
        "iterations": "v.flower_patch.size = math.random_integer(6, 14); return math.random_integer(math.pow(v.flower_patch.size, 2) / 4, math.pow(v.flower_patch.size, 2) / 3);",

        "project_input_to_floor": true,
        "x": {   "distribution": "gaussian",
            "extent": [0, "v.flower_patch.size"] },

        "z": { "distribution": "gaussian",
            "extent": [0, "v.flower_patch.size"]  },
        "y": 0
    }}
```
#### Distrubtion 
- Uniform
- Gaussian
- Inverse Gaussian
- Fixed grid
- Jittered grid


