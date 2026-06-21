//#region src/api.ts
async function e() {
	return (await (await fetch("https://ministor.ru/api/apps")).json()).items.filter((e) => e.cover !== null);
}
//#endregion
export { e as getData };
