const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export async function submitContactForm(payload) {
  const response = await fetch(`${API_BASE_URL}/api/contact/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const firstFieldError =
      data.errors && typeof data.errors === "object"
        ? Object.values(data.errors).flat()[0]
        : null;
    throw new Error(
      firstFieldError || data.message || data.detail || "Failed to send message."
    );
  }

  return data;
}
