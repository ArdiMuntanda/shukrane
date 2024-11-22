import { MdClose } from "react-icons/md";
import PropTypes from "prop-types";

PopUp.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
  trigger: PropTypes.func.isRequired,
}

export default function PopUp({isOpen = true, children, trigger}) {

    return (
      isOpen && 
      <>
        <div className="w-[100%] h-[100vh] top-0 absolute z-100 bg-kBlack opacity-65 "></div>
        <section className="p-4 pt-8  top-0 bg-white w-[100%] h-[100%] rounded absolute z-500 ml-[50%] translate-x-[-50%]  ">
          <div>
            <MdClose size="2rem" className='text-red absolute  top-2 right-2 cursor-pointer' 
            onClick={() => trigger(false)}/>

          </div>
          {children}
        </section>
      </>
    )
  }