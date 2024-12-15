import PropTypes from "prop-types";
import React from 'react';


export default function Button({ variant="filled", iconSize=24, iconComponent, 
  text, color, action, width }) {
  return (
    <button 
      className={`flex items-center m-2 px-3 py-1 rounded hover:opacity-70
        ${!iconComponent ? 'justify-center' : "justify-start"}
        ${variant === 'filled' ? 'text-white' : ''}
        `
      }
      style={{
        border: `2px solid ${color}`,
        backgroundColor: variant === 'filled' ? color : 'transparent',
        color: variant === 'outlined' ? color : 'white',
        width: width
      }}
      onClick={action}
    >
      {/* Render the icon component if provided, with the passed color */}
      {iconComponent && (
        <span className="mr-2 h-6 flex items-end">
          {/* I'm cloning so I can style the icon */}
          {React.cloneElement(iconComponent, {size: iconSize })}
        </span>
      )}

      {text && <p>{text}</p>}
    </button>
  );
}

// PropTypes validation
Button.propTypes = {
  color: PropTypes.string.isRequired, 
  variant: PropTypes.oneOf(['filled', 'outlined']),
  action: PropTypes.func.isRequired,
  iconComponent: PropTypes.element,     
  text: PropTypes.string.isRequired,
  iconSize: PropTypes.number,
  width: PropTypes.string,
};