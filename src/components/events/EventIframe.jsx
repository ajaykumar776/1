import React, { useEffect } from "react"

const EventIframe = ({ data, setShowZoomSdk }) => {
	// useEffect(() => {
	//     window.location.href = "/event-zoom-meeting";
	// }, []);

	// return (
	//     <div>
	//         <h1>Event Iframe</h1>
	//     </div>
	// )

	useEffect(() => {
		const interval = setInterval(() => {
			// pick up the zoom‐meeting iframe
			const iframe = document.querySelector(
				`iframe[src="/event-zoom-meeting?eventId=${data._id}"]`
			)
			if (!iframe) return
			try {
				const currentPath = iframe.src;
				if (!currentPath.includes('/event-zoom-meeting')) {
					// setShowZoomSdk(false)
				}
			} catch (e) {
			}
		}, 500)
		return () => clearInterval(interval)
	}, [])

	return (
		<div className="relative w-full h-full">
			<iframe
				src={`/event-zoom-meeting?eventId=${data._id}`}
				className="w-full h-full border-0"
				title="Event Meeting"
				allow="camera; microphone; fullscreen; display-capture"
			/>
		</div>
	)
}

export default EventIframe
