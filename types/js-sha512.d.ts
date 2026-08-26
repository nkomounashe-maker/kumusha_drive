declare module "js-sha512" {
  const sha512: ((message: string) => string) & { sha512: (message: string) => string };
  export default sha512;
}
