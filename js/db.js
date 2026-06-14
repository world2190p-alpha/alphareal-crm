async function getEnquiries() {
  const { data, error } = await db
    .from('enquiries')
    .select('*, calls(*)')
    .order('created_at', { ascending: false });
  if (error) { console.error(error); return []; }
  return (data || []).map(e => ({
    ...e,
    calls: (e.calls || []).sort((a, b) => b.call_date.localeCompare(a.call_date))
  }));
}
async function addEnquiry(data) {
  const { calls, ...d } = data;
  const { data: row, error } = await db.from('enquiries').insert([d]).select().single();
  if (error) { console.error(error); return null; }
  return row;
}
async function updateEnquiry(id, data) {
  const { calls, ...d } = data;
  const { error } = await db.from('enquiries').update(d).eq('id', id);
  if (error) { console.error(error); return false; }
  return true;
}
async function deleteEnquiry(id) {
  await db.from('calls').delete().eq('enquiry_id', id);
  const { error } = await db.from('enquiries').delete().eq('id', id);
  return !error;
}
async function addCall(enquiryId, note) {
  const today = new Date().toISOString().slice(0, 10);
  const { error } = await db.from('calls').insert([{ enquiry_id: enquiryId, call_date: today, note }]);
  if (!error) await db.from('enquiries').update({ last_call: today }).eq('id', enquiryId);
  return !error;
}
