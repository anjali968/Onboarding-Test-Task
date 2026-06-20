import * as Yup from 'yup';

export const ProfileSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name is too short')
    .required('Name is required'),
  age: Yup.number()
    .typeError('Age must be a number')
    .integer('Age must be an integer')
    .min(18, 'You must be at least 18 years old')
    .max(100, 'Please enter a valid age')
    .required('Age is required'),
  email: Yup.string()
    .email('Invalid email address format')
    .required('Email is required'),
});

export const SongsSchema = Yup.object().shape({
  songs: Yup.array().of(Yup.string().trim().required('Song title cannot be left empty')).min(1),
});
export const PaymentSchema = Yup.object().shape({
  cardNumber: Yup.string()
    .transform((value) => (value ? value.replace(/\s+/g, '') : ''))
    .matches(/^\d{16}$/, 'Card number must be exactly 16 digits')
    .required('Card number is required'),
  expiryDate: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Invalid Format (MM/YY)')
    .test('valid-expiry-window', 'Must be within the next 5 years', (value) => {
      if (!value) return false;
      const [monthStr, yearStr] = value.split('/');
      const month = parseInt(monthStr, 10);
      const year = parseInt(yearStr, 10) + 2000;
      
      const currentYear = new Date().getFullYear();
      const currentMonth = new Date().getMonth() + 1;

      if (year < currentYear || year > currentYear + 5) return false;
      if (year === currentYear && month < currentMonth) return false;
      return true;
    })
    .required('Expiry date is required'),
  cvv: Yup.string()
    .matches(/^\d{3}$/, 'CVV must be 3 digits')
    .required('CVV is required'),
});