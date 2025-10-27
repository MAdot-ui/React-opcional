import * as am from "./api/api.model";
import * as vm from "./list.vm";

export const mapCharacterToVM = (data: am.Character): vm.Character => ({
  id: data.id,
  name: data.name,
  image: data.image,
});

export const mapCharactersToVM = (data: am.Character[]): vm.Character[] =>
  data.map((item) => mapCharacterToVM(item));
