export const formatCardNumber = (value: string): string => {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  const matches = v.match(/\d{4,16}/g);
  const match = (matches && matches[0]) || '';
  const parts = [];

  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4));
  }

  return parts.length > 0 ? parts.join(' ') : v;
};

export const formatExpiryDate = (value: string): string => {
  let input = value.replace(/\D/g, ''); 
  if (input.length > 4) input = input.substring(0, 4);
  if (input.length > 2) {
    input = `${input.substring(0, 2)}/${input.substring(2)}`;
  }
  return input;
};