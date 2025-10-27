import * as am from "./api/api.model";
import * as vm from "./detail.vm";

export const mapCharacterDetailToVM = (
  data: am.CharacterDetail
): vm.CharacterDetail => ({
  id: data.id,
  status: data.status,
  species: data.species,
  name: data.name,
  type: data.type,
  gender: data.gender,
  image: data.image,
});
