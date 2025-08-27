// import React from 'react';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import emailjs from '@emailjs/browser';
// import { toast } from 'react-hot-toast';

// const ContactMap = () => {
//   const formik = useFormik({
//     initialValues: {
//       name: '',
//       email: '',
//       message: ''
//     },
//     validationSchema: Yup.object({
//       name: Yup.string()
//         .min(3, 'Ad ən az 3 simvol olmalıdır')
//         .required('Ad vacibdir'),
//       email: Yup.string()
//         .email('Düzgün email daxil edin')
//         .required('Email vacibdir'),
//       message: Yup.string()
//         .min(10, 'Mesaj ən az 10 simvol olmalıdır')
//         .required('Mesaj vacibdir')
//     }),
//     onSubmit: (values, { resetForm }) => {
//       emailjs
//         .send('service_mjyf7bo', 'template_y7mm6ol', values, 'AOA96kjsc0a9n3FN-')
//         .then(() => {
//           toast.success('Mesaj uğurla göndərildi!');
//           resetForm();
//         })
//         .catch(() => {
//           toast.error('Mesaj göndərilmədi, yenidən cəhd edin.');
//         });
//     }
//   });

//   return (
//     <section id="scroll-map" className="py-16">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Left Form */}
//           <div className="lg:w-1/2">
//             <div>
//               <h3 className="text-3xl font-semibold mb-4">Ask us anything</h3>
//               <p className="text-gray-600 mb-6">
//                 Your email address will not be published. Required fields.
//               </p>

//               <form onSubmit={formik.handleSubmit} className="space-y-4">
//                 <div className="flex flex-col sm:flex-row gap-4">
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Full Name"
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur}
//                     value={formik.values.name}
//                     className="w-full sm:w-1/2 p-4 bg-gray-100 outline-none rounded"
//                   />
//                   {formik.touched.name && formik.errors.name && (
//                     <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
//                   )}

//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Email Address"
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur}
//                     value={formik.values.email}
//                     className="w-full sm:w-1/2 p-4 bg-gray-100 outline-none rounded"
//                   />
//                   {formik.touched.email && formik.errors.email && (
//                     <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
//                   )}
//                 </div>

//                 <div>
//                   <textarea
//                     name="message"
//                     placeholder="Your Comment..."
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur}
//                     value={formik.values.message}
//                     className="w-full p-4 bg-gray-100 outline-none rounded h-36 resize-none"
//                   />
//                   {formik.touched.message && formik.errors.message && (
//                     <p className="text-red-500 text-sm mt-1">{formik.errors.message}</p>
//                   )}
//                 </div>

//                 <button
//                   type="submit"
//                   className="bg-black text-white px-10 py-4 rounded hover:bg-gray-800 transition"
//                 >
//                   Send Message
//                 </button>
//               </form>
//             </div>
//           </div>

//           {/* Right Map */}
//           <div className="lg:w-1/2">
//             <iframe
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.1721992496173!2d49.86794597582567!3d40.38287597144504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307de28bc878af%3A0x5e324b5681f291aa!2sM%C4%B0T%20Academy!5e0!3m2!1sen!2saz!4v1739719591511!5m2!1sen!2saz"
//               className="w-full h-96 lg:h-full border-0 rounded"
//               allowFullScreen
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactMap;



import React from 'react';

const ContactMap = () => {
  return (
    <section id="scroll-map" className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Form */}
          <div className="lg:w-1/2">
            <div>
              <h3 className="text-3xl font-semibold mb-4">Ask us anything</h3>
              <p className="text-gray-600 mb-6">
                Your email address will not be published. Required fields.
              </p>

              <form className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full sm:w-1/2 p-4 bg-gray-100 outline-none rounded"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full sm:w-1/2 p-4 bg-gray-100 outline-none rounded"
                  />
                </div>

                <div>
                  <textarea
                    placeholder="Your Comment..."
                    className="w-full p-4 bg-gray-100 outline-none rounded h-36 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-black text-white px-10 py-4 rounded hover:bg-gray-800 transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Right Map */}
          <div className="lg:w-1/2">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.1721992496173!2d49.86794597582567!3d40.38287597144504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307de28bc878af%3A0x5e324b5681f291aa!2sM%C4%B0T%20Academy!5e0!3m2!1sen!2saz!4v1739719591511!5m2!1sen!2saz"
              className="w-full h-96 lg:h-full border-0 rounded"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
