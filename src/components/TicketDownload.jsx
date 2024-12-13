import React, { useRef } from 'react'; 
import PropTypes from 'prop-types'
import { MdDownload } from 'react-icons/md'
import Button from './Button'
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import extractDate from '../utils/dateFormat';
import { IoMdBus } from 'react-icons/io';
import Ticket from './Ticket';

function TicketDownload({owner, ticket, event}) {
    const pageRef = useRef();

    const handleDownloadPDF = async () => {
        const element = pageRef.current;
        const canvas = await html2canvas(element, {useCORS: true});
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("page.pdf");
    };


    return <>

        <div className="text-center">
          <h1 className=" text-2xl md:text-4xl font-bold mt-4 mb-6 md:w-[75%] m-auto">You just got your Ticket</h1>
          <p className="md:text-lg md:w-[75%] m-auto ">
            Another phrase that give explanation and clarify the context for
            those who came in without knowing what this plateform is for
          </p>
          <section className='md:flex items-center justify-center w-[50%] m-auto'>
            <img src={owner.photo} alt={owner.firstname} className='h-40 w-40 rounded m-auto my-6'/>
            <ul className=' md:text-left'>
                <li className='text-lg font-bold '>{owner.firstname + " " +owner.lastname}</li>
                <li className='text-lg'>{owner.tel}</li>
                <li className='flex items-center justify-center'>{ticket.bus ? <><IoMdBus size={40}/> Bus included</> : null}</li>
            </ul>
          </section>
          <section ref={pageRef} className='md:w-[65%] m-auto flex items-center justify-between bg-gray-500 rounded-lg my-8 px-4'>
            {ticket && 
                <Ticket ticketRank={event.nbr_ticket + 1} qrCode={ticket.qr} bus={ticket.bus} />
            }
          </section>
          <div className='my-6 w-[100%] flex justify-around'>
            <Button text="Download" variant="filled" color="black" iconComponent={<MdDownload />} action={handleDownloadPDF} />

          </div>


        </div>
    </>
}

TicketDownload.propTypes = {
    owner: PropTypes.object, 
    ticket: PropTypes.object, 
    event: PropTypes.object, 
}

export default TicketDownload