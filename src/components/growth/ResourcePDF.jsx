import React, { useState } from "react"
import downloadIcon from "../../assets/icons/downloadIcon.svg"
import pdfDownLoad from "../../assets/icons/pdfDownLoad.png"
// import shareicon from "../../assets/icons/shareIcon.svg";
import powerIcon from "../../assets/icons/PowerIcon.svg"
import { useLocation, useNavigate } from "react-router-dom"
import ResourcesCard from "./ResourcesCard"
import PopupModal from "components/shared/PopUpModel"
import downloadsuccess from "../../assets/images/DownloadSucces.svg"
import { useSelector } from "react-redux"
// import growth_programs from "./resource.json";

const ResourcePDF = () => {
	// const { response: { resources = [] } = {} } = growth_programs;

	const { myResources } = useSelector((state) => state.growth)

	const location = useLocation()
	const { state: isUpdateData } = location || {}
	const navigate = useNavigate()

	const [isOpen, setIsOpen] = useState(false)

	const handleOpen = async () => {
		setIsOpen(true)
		// Trigger file download
		// const link = document.createElement('a');
		// link.href = isUpdateData.file;
		// link.setAttribute('download', isUpdateData.title || 'download.pdf');
		// link.setAttribute('target', '_blank');
		// link.click();

		let taskUrl = isUpdateData.file
		try {
			const response = await fetch(taskUrl, {
				method: "GET",
				mode: "cors",
			})
			const blob = await response.blob()
			const url = window.URL.createObjectURL(blob)
			const a = document.createElement("a")
			a.href = url
			a.download =
				decodeURIComponent(taskUrl.split("/").pop()) || "download.pdf" // Extract filename from URL or use default
			document.body.appendChild(a)
			a.click()
			a.remove()
			window.URL.revokeObjectURL(url) // Clean up
		} catch (error) {
			console.error("Download failed:", error)
		}
	}
	const handleClose = () => setIsOpen(false)

	const handleButtonClick = () => {
		navigate("/growth#my-resources")
		setIsOpen(false)
	}

	// Filter resources to exclude the active resource
	const filteredResources = myResources.filter(
		(resource) => resource._id !== isUpdateData?._id
	)

	return (
		<>
			<div className="grid grid-cols-12 gap-x-3">
				<div className="col-span-12 md:col-span-5 xl:col-span-4 w-full md:w-[90%] mx-auto ">
					<div className="h-[430px] rounded-[8px] overflow-hidden shrink-0 border ">
						<img
							src={isUpdateData?.coverImage?.thumbnail}
							alt=""
							className="object-fill h-full w-full"
						/>
					</div>

					<div
						onClick={handleOpen}
						className="bg-[#141414] rounded-[75px] text-white my-3 py-2 flex justify-center items-center gap-x-2 text-[16px] font-medium cursor-pointer"
					>
						<img
							src={downloadIcon}
							alt="downloadIcon"
							className="object-contain"
						/>
						Download Now
					</div>
					<div
						onClick={() =>
							navigate("/growth/viewpdf", {
								state: { file: isUpdateData.file },
							})
						}
						className="border border-[#141414] rounded-[75px] text-[#141414] my-3 py-2 flex justify-center items-center gap-x-2 text-[16px] font-medium cursor-pointer"
					>
						<img
							src={pdfDownLoad}
							alt="pdfDownLoad"
							className="object-contain"
						/>
						View PDF file
					</div>
				</div>
				<div className="col-span-12 md:col-span-7 xl:col-span-8 p-4">
					{/* File Type */}
					<div className="flex justify-between items-center">
						<div className="flex justify-start items-center gap-x-3">
							<span className="text-[#8F8F8F] text-[16px] font-medium leading-[25px] tracking-[-0.24px]">
								file type:
							</span>
							<span className="text-[#0156D2] text-[12px] leading-[100%] bg-[#E9EFFF] rounded-[75px] py-[6px] px-[10px]">
								{isUpdateData.fileType ??
									isUpdateData.file_type}
							</span>
						</div>
						{/* <img src={shareicon} alt="shareicon" className="object-contain" /> */}
					</div>

					{/* Title */}
					<div className="text-left space-y-5">
						<div className="text-[16px] lg:text-[20px] font-semibold capitalize leading-[135%] mt-2 ">
							{isUpdateData.title}
						</div>

						{/* Description */}
						<div>
							<span className="text-[16px] font-bold leading-[135%]">
								Description:
							</span>
							<div
								className="text-[14px] lg:text-[16px] text-[#666666] font-normal py-[16px]"
								dangerouslySetInnerHTML={{
									__html: isUpdateData.description,
								}}
							></div>
						</div>

						{/* Key Takeaways */}
						<div>
							<span className="text-[16px] font-bold leading-[135%]">
								Key Takeaways
							</span>
							{isUpdateData.keyTakeaways.map(
								({ text }, index) => (
									<div
										key={index}
										className="flex justify-start items-center gap-x-2 py-2"
									>
										<img
											src={powerIcon}
											alt="powerIcon"
											className="object-contain mt-1"
										/>
										<div
											className="text-[14px] lg:text-[16px] text-[#666666] font-normal"
											dangerouslySetInnerHTML={{
												__html: text,
											}}
										/>
									</div>
								)
							)}
						</div>
					</div>
				</div>
			</div>

			<div className="flex justify-between items-center my-6">
				<div className="text-[16px] lg:text-[20px] font-bold leading-[135%]">
					Other Resources
				</div>
				<div
					onClick={() => navigate("/growth/allresource")}
					className="text-[#0156D2] text-[14px] lg:text-[16px] underline leading-[20px] cursor-pointer"
				>
					View All
				</div>
			</div>
			<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
				{filteredResources.slice(0, 4).map((card, index) => (
					<ResourcesCard
						key={card._id}
						title={card.title}
						imageUrl={card?.coverImage?.thumbnail}
						card={card}
						expertTop={index === 0}
					/>
				))}
			</div>

			<PopupModal
				isOpen={isOpen}
				onClose={handleClose}
				image={downloadsuccess}
				title="Download successfully"
				text="Your file has been downloaded successfully"
				buttonText="Go to My Resources"
				buttonOnClick={handleButtonClick}
				secondaryButtonText="Close"
				secondaryButtonOnClick={handleClose}
			/>
		</>
	)
}

export default ResourcePDF
