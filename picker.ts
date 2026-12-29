export async function requestCameraPermissionsAsync() {
  return { granted: true };
}
export function launchCameraAsync() {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.setAttribute("capture", "environment");
    input.oncancel = () => resolve({ canceled: true });
    input.onchange = () => {
      const f = input.files?.[0];
      resolve(
        f?.type.startsWith("image/")
          ? { assets: [{ uri: URL.createObjectURL(f), fileSize: f.size }] }
          : { canceled: true },
      );
    };
    input.click();
  });
}
