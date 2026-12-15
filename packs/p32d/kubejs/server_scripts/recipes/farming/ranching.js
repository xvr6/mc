// Create Rancher realted adjustments

ServerEvents.recipes((event) => {
  // - Make tannin recipe tag based
  event.remove({ output: Fluid.of("createrancher:tannin") });
  event.recipes.create.mixing(Fluid.of("createrancher:tannin", 500), [
    Ingredient.of("#c:foods/berry"),
    Fluid.of("minecraft:water", 500),
  ]);

  // Tannin fluid -> power change to be inline with similar recipes
  event.remove({ id: `createrancher:compacting/tannic_powder` });
  event.recipes.create
    .mixing(
      ["createrancher:tannic_powder", "ratatouille:boil_stone"],
      ["ratatouille:boil_stone", Fluid.of("createrancher:tannin", 500)],
    )
    .heated();
});
