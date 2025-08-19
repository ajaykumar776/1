import React, { useState, useEffect } from "react"
import SelectInput from "components/shared/SelectInput"
import MultiSelect from "components/shared/MultiSelect"
import { userApi } from "../../../../services/auth_api"
import { useDispatch, useSelector } from "react-redux"
import { getMyProfile, setProfileCalled } from "@feature/slice/appSlice"
import { useToast } from "components/shared/ToastManager"
import SelectInputDynLocation from "components/shared/SelectInputDynLocation"

const CompanyDetails = ({ company_details }) => {
	const dispatch = useDispatch()
	const showToast = useToast()

	const {
		dependency: {
			industry_dd: industryArr,
			natureofbusiness_dd: natureofbusinessArr,
		},
	} = useSelector((state) => state.app)

	const [formData, setFormData] = useState({
		name: "",
		about: "",
		establishedMonth: "",
		establishedYear: "",
		website_link: "",
		country: "",
		address: "",
		state: "",
		city: "",
		zip: "",
		location: "",
		loc_coord: {},
		location_obj: {},
		business_type: "",
		business_reg_type: "",
		industry: "",
		subindustry: [],
		nature_of_business: [],
	})

	const [formErrors, setFormErrors] = useState({})

	const months = [
		{ value: "January", label: "January" },
		{ value: "February", label: "February" },
		{ value: "March", label: "March" },
		{ value: "April", label: "April" },
		{ value: "May", label: "May" },
		{ value: "June", label: "June" },
		{ value: "July", label: "July" },
		{ value: "August", label: "August" },
		{ value: "September", label: "September" },
		{ value: "October", label: "October" },
		{ value: "November", label: "November" },
		{ value: "December", label: "December" },
	]

	const handleInputChange = (e) => {
		const { name, value } = e.target
		setFormData((prev) => ({ ...prev, [name]: value }))
	}

	const handleSelectChange = (name, value) => {
		setFormData((prev) => ({ ...prev, [name]: value }))
	}

	const handleLocationChange = (loc) => {
		handleSelectChange("location", loc.name)
		handleSelectChange("loc_coord", {
			type: "Point",
			coordinates: [loc.lng, loc.lat],
		})
		handleSelectChange("location_obj", {
			"country": loc.country,
			"state": loc.state,
			"city": loc.city,
			"pincode": loc.pincode,
			"latitude": loc.lat,
			"longitude": loc.lng
		})
	}

	const validateForm = () => {
		const errors = {}
		if (!formData.name?.trim()) errors.name = "Company Name is required"
		if (!formData.about?.trim()) errors.about = "About is required"
		// if (!formData.establishedMonth) errors.establishedMonth = "Month is required";
		// if (!formData.establishedYear) errors.establishedYear = "Year is required";
		// if (!formData.website_link?.trim()) errors.website_link = "Website link is required";
		if (!formData.location?.trim()) errors.location = "Location is required"
		if (!formData.nature_of_business?.length)
			errors.nature_of_business = "Select at least one"
		if (!formData.industry) errors.industry = "Industry is required"
		if (!formData.subindustry?.length)
			errors.subindustry = "Select at least one sub-industry"

		setFormErrors(errors)
		return Object.keys(errors).length === 0
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		if (!validateForm()) {
			showToast("Please fill all required fields", "error")
			return
		}

		const companyId = company_details[0]?._id
		const response = await userApi.updateCompanyDetails({
			companyId,
			formData,
		})

		if (response.status) {
			dispatch(setProfileCalled(false))
			dispatch(getMyProfile())
			showToast("Saved Successfully", "success")
			setIsEdit(false)
		} else {
			showToast("Something went wrong", "error")
		}
	}

	useEffect(() => {
		if (company_details && company_details.length > 0) {
			const details = company_details[0]
			setFormData({
				name: details.name || "",
				about: details.about || "",
				business_type: details.business_type || "",
				industry: details.industry || "",
				subindustry: details.subindustry || [],
				establishedMonth: details.establishedMonth || "",
				establishedYear: details.establishedYear || "",
				website_link: details.website_link || "",
				country: details.country || "",
				address: details.address || "",
				state: details.state || "",
				city: details.city || "",
				zip: details.zip || "",
				location: details.location || "",
				loc_coord: details.loc_coord || {},
				location_obj: details.location_obj || {},
				nature_of_business: details.nature_of_business || [],
				business_reg_type: details.business_reg_type || "",
			})
		}
	}, [company_details])

	const [industryOptions, setIndustryOptions] = useState([])
	const [subIndustryOptions, setSubIndustryOptions] = useState([])
	const [natureOfBusinessOptions, setNatureOfBusinessOptions] = useState([])

	useEffect(() => {
		const newIndu = industryArr?.map((item) => ({
			value: item.industry,
			label: item.industry,
		}))
		setIndustryOptions(newIndu || [])

		if (formData.industry) {
			const subIndu =
				industryArr
					?.find((item) => item.industry === formData.industry)
					?.subindustry?.map((sub_item) => ({
						value: sub_item,
						label: sub_item,
					})) || []
			setSubIndustryOptions(subIndu)
		}
	}, [industryArr, formData.industry])

	useEffect(() => {
		const newNat = natureofbusinessArr?.map((item) => ({
			value: item.name,
			label: item.name,
		}))
		setNatureOfBusinessOptions(newNat || [])
	}, [natureofbusinessArr])

	const [isEdit, setIsEdit] = useState(false)

	return (
		<div className="bg-[#FCFCFC] rounded-[16px]">
			<div className="py-2 bg-[#F1EDE1] rounded-t-[16px] flex justify-between items-center px-4">
				<span className="text-[#141414] text-[20px] leading-[40px] font-medium">
					Company Details
				</span>
				{!isEdit && (
					<button
						onClick={() => setIsEdit(true)}
						className="bg-[#141414] text-[#FEFEFE] text-[16px] leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg"
					>
						Edit
					</button>
				)}
			</div>

			<form
				className="p-5 space-y-3"
				onSubmit={handleSubmit}
			>
				<div className="space-y-1">
					<label>
						Company Name <span className="text-red-600">*</span>
					</label>
					<input
						name="name"
            disabled={!isEdit}
						value={formData.name}
						onChange={handleInputChange}
						className="w-full p-2 border rounded"
					/>
					{formErrors.name && (
						<p className="text-red-500 text-sm">
							{formErrors.name}
						</p>
					)}
				</div>

				<div className="space-y-1">
					<label>
						About <span className="text-red-600">*</span>
					</label>
					<textarea
						name="about"
            disabled={!isEdit}
						value={formData.about}
						onChange={handleInputChange}
						className="w-full p-2 border rounded"
					/>
					{formErrors.about && (
						<p className="text-red-500 text-sm">
							{formErrors.about}
						</p>
					)}
				</div>

				<div className="grid sm:grid-cols-2 gap-4">
					<div className="space-y-1">
						<label>
							Established Month{" "}
							<span className="text-red-600">*</span>
						</label>
						<SelectInput
							options={months}
              disabled={!isEdit}
							value={formData.establishedMonth}
							onChange={(e) =>
								handleSelectChange(
									"establishedMonth",
									e.target.value
								)
							}
							className="!w-full !px-2 !py-[11px] !border border-[#ededee] !rounded"
						/>
						{formErrors.establishedMonth && (
							<p className="text-red-500 text-sm">
								{formErrors.establishedMonth}
							</p>
						)}
					</div>
					<div className="space-y-1">
						<label>
							Established Year{" "}
							<span className="text-red-600">*</span>
						</label>
						<input
							type="number"
              disabled={!isEdit}
							name="establishedYear"
							value={formData.establishedYear}
							onChange={handleInputChange}
							className="w-full p-2 border rounded"
						/>
						{formErrors.establishedYear && (
							<p className="text-red-500 text-sm">
								{formErrors.establishedYear}
							</p>
						)}
					</div>
				</div>

				<div className="space-y-1">
					<label>
						Company Website <span className="text-red-600">*</span>
					</label>
					<input
						name="website_link"
            disabled={!isEdit}
						value={formData.website_link}
						onChange={handleInputChange}
						className="w-full p-2 border rounded"
					/>
					{formErrors.website_link && (
						<p className="text-red-500 text-sm">
							{formErrors.website_link}
						</p>
					)}
				</div>

				<div className="space-y-1">
					<label>
						Location <span className="text-red-600">*</span>
					</label>
					<SelectInputDynLocation
            disabled={!isEdit}
						value={formData.location}
						onChange={handleLocationChange}
					/>
					{formErrors.location && (
						<p className="text-red-500 text-sm">
							{formErrors.location}
						</p>
					)}
				</div>

				<div className="space-y-1">
					<label>
						Nature of Business{" "}
						<span className="text-red-600">*</span>
					</label>
					<MultiSelect
            disabled={!isEdit}
						options={natureOfBusinessOptions}
						value={formData.nature_of_business}
						onChange={(value) =>
							handleSelectChange("nature_of_business", value)
						}
					/>
					{formErrors.nature_of_business && (
						<p className="text-red-500 text-sm">
							{formErrors.nature_of_business}
						</p>
					)}
				</div>

				<div className="space-y-1">
					<label>
						Industry <span className="text-red-600">*</span>
					</label>
					<SelectInput
            placement={"top"}
            disabled={!isEdit}
						options={industryOptions}
						value={formData.industry}
						onChange={(e) => {
							handleSelectChange("industry", e.target.value)
							handleSelectChange("subindustry", [])
						}}
					/>
					{formErrors.industry && (
						<p className="text-red-500 text-sm">
							{formErrors.industry}
						</p>
					)}
				</div>

				<div className="space-y-1">
					<label>
						Sub-Industry <span className="text-red-600">*</span>
					</label>
					<MultiSelect
            placement={"top"}
            disabled={!isEdit}
						options={subIndustryOptions}
						value={formData.subindustry}
						onChange={(value) =>
							handleSelectChange("subindustry", value)
						}
					/>
					{formErrors.subindustry && (
						<p className="text-red-500 text-sm">
							{formErrors.subindustry}
						</p>
					)}
				</div>

				<div className="flex justify-end items-center pt-4">
					{isEdit && (
						<>
							<button
								type="button"
								onClick={() => setIsEdit(false)}
								className="border-[#141414] border text-[14px] sm:text-base leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg"
							>
								Cancel
							</button>
							<button
								type="submit"
								className="bg-[#141414] border-[#141414] border text-[#FEFEFE] text-[14px] sm:text-base leading-[20px] font-medium py-2 px-4 mr-4 uppercase rounded-lg"
							>
								Save
							</button>
						</>
					)}
				</div>
			</form>
		</div>
	)
}

export default CompanyDetails
