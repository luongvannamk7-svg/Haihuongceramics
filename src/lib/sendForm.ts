/** Trả về true chỉ khi máy chủ xác nhận đã gửi được email. */
export async function sendForm(url: string, data: unknown): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    return res.ok && (await res.json()).success === true
  } catch {
    return false
  }
}
