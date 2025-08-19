
import downloadsuccess from "../../assets/images/DownloadSucces.svg";


import Modal from "components/shared/Model";
const CreateSuccessModal = ({isOpen ,isCross ,onClose,onCancel, type = 'added'}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="365px" isCross={false}>
      <div className="text-center flex justify-center items-center flex-col space-y-2 p-3 md:p-6">
        <img
          src={downloadsuccess}
          alt="downloadsuccess"
          className="w-[80px] h-[80px] rounded-lg mb-4"
        />
        <div className="text-[16px] md:text-[18px] font-bold leading-[135%] mb-4">
        Notes {type === 'added' ? 'added' : 'updated'} successfully 
        </div>
        <div className="text-[14px] md:text-[15px] text-[#666666] font-normal ">
        Your note has been {type === 'added' ? 'added' : 'updated'}  successfully! Keep building your knowledge base with valuable insights and reflections.
        </div>
        <div className="w-full space-y-4">
          <button
            onClick={onCancel}
            className="bg-[#141414] border cursor-pointer  border-[#141414] w-full rounded-[75px] text-white py-2 text-[14px] md:text-[16px] font-medium"
          >
            Go to My notes
          </button>
        </div>
      </div>
  </Modal>
  )
}

export default CreateSuccessModal