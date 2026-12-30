export * from './country-dial-codes';
export * from './translations';

// Per-language Authenticator dictionaries, so apps can load one language
// without bundling every dictionary via `translations`.
export {
  deDict,
  enDict,
  esDict,
  frDict,
  huDict,
  idDict,
  itDict,
  jaDict,
  krDict,
  nbDict,
  nlDict,
  plDict,
  ptDict,
  zhDict,
  svDict,
  trDict,
  ruDict,
  heDict,
  uaDict,
  thDict,
} from './dictionaries';
