import React, { useEffect, useState } from "react"
import ArrowRight from "../../assets/IconComponents/ArrowRight"
import VideoCamera from "../../assets/IconComponents/VideoCamera"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { MyProgramsSkeleton } from "components/layout/LayoutSkeletons"
import NoResource from "../../assets/images/NoResource.svg"

const MyPrograms = () => {
	const navigate = useNavigate()

	const { myPrograms, loading } = useSelector((state) => state.growth)

	const {
		auth: { user: c_user },
	} = useSelector((state) => state.app)

	const [activePrograms, setActivePrograms] = useState([])

	useEffect(() => {
    let checkPrograms = []
    let actProg = []
		let currentDate = new Date()
		c_user?.growth_programs?.forEach((program) => {
			let accessToDate = new Date(program?.access_to)
			if (accessToDate >= currentDate) {
				checkPrograms.push(program?._id)
			}
		})
		myPrograms?.forEach((program) => {
			if (checkPrograms.includes(program?._id)) {
				actProg.push(program)
			}
		})
    setActivePrograms(actProg);
	}, [c_user, myPrograms])

	const handleGetStarted = (program) => {
		navigate("/growth/started-program", { state: { program } })
	}

	const handleOverview = (program) => {
		navigate("/growth/program-overview", { state: { program } })
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mx-2 md:mx-0">
			{loading ? (
				// Render skeletons while loading
				Array.from({ length: 6 }).map((_, i) => (
					<MyProgramsSkeleton key={i} />
				))
			) : activePrograms?.length ? (
				activePrograms.map((program, index) => (
					<div
						key={index}
						className="bg-white flex flex-col rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl"
					>
						{/* Cover Image */}
						<div className="h-[150px] rounded-t-2xl overflow-hidden">
							<img
								src={program.coverImage?.thumbnail || ""}
								alt="coverImage"
								className="object-cover w-full h-full"
								loading="lazy"
								referrerPolicy="no-referrer"
								decoding="async"
								fetchpriority="low"
								style={{
									imageRendering: "-webkit-optimize-contrast",
								}}
							/>
						</div>

						{/* Content */}
						<div className="p-4 flex-grow flex flex-col justify-between">
							{/* Mentor Info */}
							<div className="flex justify-between items-center text-gray-500 text-sm font-normal">
								<div className="flex gap-2 items-center">
									<div className="w-7 h-7 rounded-full border bg-gray-100 overflow-hidden">
										<img
											src={program.mentor_image || ""}
											alt="mentor_image"
											className="object-contain"
										/>
									</div>
									<div>{program.mentor}</div>
								</div>
								<div className="flex items-center gap-2">
									<VideoCamera />
									<span className="text-gray-400 text-sm">
										{program.video_count === 0
											? "0"
											: program.video_count === 1
											? "1 video"
											: `${program.video_count} videos`}
									</span>
								</div>
							</div>

							{/* Title */}
							<div className="text-lg font-semibold leading-[150%] mt-3">
								{program.title}
							</div>

							{/* Buttons */}
							<div className="flex justify-between flex-wrap items-center mt-4">
								<button
									className="text-black border border-black hover:bg-black hover:text-white rounded-full py-2 px-4 text-base font-medium"
									onClick={() => handleGetStarted(program)}
								>
									Get Started
								</button>
								<div
									className="flex items-center gap-2 cursor-pointer"
									onClick={() => handleOverview(program)}
								>
									<span className="text-blue-600 font-medium text-sm md:text-base">
										Overview
									</span>
									<ArrowRight />
								</div>
							</div>
						</div>
					</div>
				))
			) : (
				// No programs and not loading
				<div className="text-center col-span-12 text-gray-500 text-lg font-normal">
					<div className="w-[300px] mx-auto flex justify-center items-center flex-col py-14 h-[300px] space-y-5">
						<img
							src={NoResource}
							alt="No Resource"
							className="object-contain"
						/>
						<h2 className="text-[16px] font-bold leading-[135%]">
							No Programs
						</h2>
						<div className="text-[#525252] text-[14px] font-normal leading-[24px] text-center">
							Currently you don’t have any Programs.
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

export default MyPrograms
