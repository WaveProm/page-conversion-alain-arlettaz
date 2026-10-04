const opensNativeSheet = (url) =>
  typeof navigator.share === "function" &&
  navigator.canShare?.({ url }) !== false;

const copyBySelection = (text) => {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.className = "pointer-events-none fixed top-0 left-0 opacity-0";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  return copied;
};

const copy = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyBySelection(text);
  }
};

export const shareLink = async (url) => {
  if (opensNativeSheet(url)) {
    try {
      await navigator.share({ url });
      return "shared";
    } catch (error) {
      if (error.name === "AbortError") return "shared";
    }
  }
  return (await copy(url)) ? "copied" : "unavailable";
};
