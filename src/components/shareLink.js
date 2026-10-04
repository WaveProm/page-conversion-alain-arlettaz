const opensNativeSheet = (invitation) =>
  typeof navigator.share === "function" &&
  navigator.canShare?.(invitation) !== false;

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

export const shareLink = async (invitation) => {
  if (opensNativeSheet(invitation)) {
    try {
      await navigator.share(invitation);
      return "shared";
    } catch (error) {
      if (error.name === "AbortError") return "shared";
    }
  }
  return (await copy(invitation.url)) ? "copied" : "unavailable";
};
