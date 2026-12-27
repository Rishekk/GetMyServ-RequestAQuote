export const categories = ['Maintenance', 'Cleaning', 'Moving', 'Landscaping', 'Other'];

export function validateRequest(body) {
  const errors = {};
  const data = {};
  for (const [field, limit] of [['title', 120], ['city', 80]]) {
    data[field] = typeof body?.[field] === 'string' ? body[field].trim() : '';
    if (!data[field] || data[field].length > limit) {
      errors[field] = `Enter a ${field} between 1 and ${limit} characters.`;
    }
  }
  data.category = body?.category;
  if (!categories.includes(data.category)) errors.category = 'Choose a listed category.';
  const budget = body?.budget;
  data.budget = ['number', 'string'].includes(typeof budget) ? String(budget).trim() : '';
  if (!/^\d{1,10}(\.\d{1,2})?$/.test(data.budget) || Number(data.budget) <= 0) {
    errors.budget = 'Enter a positive AED amount up to 9,999,999,999.99 with at most two decimals.';
  }
  return {data, errors};
}

export function presentRequest({ _count, ...request }) {
  return { ...request, budget: String(request.budget), quoteCount: _count.quotes };
}
