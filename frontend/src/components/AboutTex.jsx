// import React from 'react'

// const AboutText = () => {
//   return (
//     <section
//       className="about-text py-5 py-20 sm:py-5 md:py-12"
//       id="about-text"
//     >
//       <div className="py-5 container mx-auto px-4">
//         <h2 className="text-center text-3xl md:text-4xl lg:text-4xl mb-16">
//           As a modern sexual wellness company built on quality, <br />
//           simplicity and inclusivity, we’re on a mission to make intimacy <br />
//           better- for all people.
//         </h2>
//       </div>
//     </section>
//   )
// }

// export default AboutText


import React from 'react'

const AboutText = () => {
  return (
    <section
      className="about-text py-20 sm:py-10 md:py-20" // daha hündür padding
      id="about-text"
    >
      <div className="container mx-auto px-6 max-w-7xl"> {/* geniş container */}
        <h2 className="text-center text-3xl md:text-4xl lg:text-5xl mb-20 leading-relaxed">
          As a modern sexual wellness company built on quality, <br />
          simplicity and inclusivity, we’re on a mission to make intimacy <br />
          better- for all people.
        </h2>
      </div>
    </section>
  )
}

export default AboutText
