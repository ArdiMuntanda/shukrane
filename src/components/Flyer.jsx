import PropTypes from 'prop-types';
import React from 'react'; 
import picture1 from "../assets/SHUKRAN ticket 1.png";

function Flyer({flyer=picture1}) {
  return (
    <img src={flyer} alt="flyer du concert" className="md:w-[60%] w-[85%] m-auto my-4 bg-gray-500  "/>
  )
}

Flyer.propTypes = {
    flyer: PropTypes.any.isRequired, 
  };

export default Flyer