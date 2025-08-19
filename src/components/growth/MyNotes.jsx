import React, { useState, useEffect, useCallback } from "react";
import { formatDistanceToNow } from "date-fns";
import searchIcon from "../../assets/icons/searchIcon.svg";
import noteIcon from "../../assets/icons/noteIcon.svg";
import SelectInput from "../shared/SelectInput";
import ArrowRight from "../../assets/IconComponents/ArrowRight";
import CreateNoteDrawer from "./CreateNoteDrawer";
import emptyNote from "../../assets/images/emptyNote.svg";
import { getMyNotes } from "../../services/growth_api";
import ViewNotesDrawer from "./ViewNotesDrawer";
import { useSelector } from "react-redux";
import debounce from "lodash.debounce";
import { cx } from "classnames";

const MyNotes = () => {
  const [filters, setFilters] = useState({
    industry: "",
    selectedProgramId: "",
    searchQuery: "",
    currentPage: 1,
    totalPages: 1,
    loading: true,
    myNotes: [],
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isViewDrawerOpen, setIsViewDrawerOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  const { myPrograms } = useSelector((state) => state.growth);

  const debouncedSearch = useCallback(
    debounce((query) => {
      setFilters((prev) => ({ ...prev, searchQuery: query, currentPage: 1 }));
    }, 300),
    []
  );

  const handleSearch = (event) => {
    const query = event.target.value;
    setFilters((prev) => ({ ...prev, searchQuery: query })); // Immediate update to the search field
    debouncedSearch(query); // Delayed update for debounced search logic
  };

  const fetchNotes = async () => {
    const { selectedProgramId, industry, searchQuery, currentPage } = filters;
    try {
      setFilters((prev) => ({ ...prev, loading: true }));
      const params = {
        page: currentPage,
        growth_program_id: selectedProgramId,
        industry,
        title: searchQuery,
      };
      if(selectedProgramId == 'General'){
        params.growth_program_id = ''
        params.module_type = selectedProgramId;
      }
      const filteredNotes = await getMyNotes(params);
      const formattedNotes = formatNotes(
        filteredNotes.response.notes,
        myPrograms
      );

      setFilters((prev) => ({
        ...prev,
        myNotes:
          currentPage === 1
            ? formattedNotes
            : [...prev.myNotes, ...formattedNotes],
        totalPages: filteredNotes.response.totalPages || 1,
        loading: false,
      }));
    } catch (err) {
      console.error("Error fetching notes:", err);
      setFilters((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [
    filters.currentPage,
    filters.selectedProgramId,
    filters.industry,
    filters.searchQuery,
    myPrograms,
  ]);

  const formatRelativeDate = (dateString) =>
    formatDistanceToNow(new Date(dateString), { addSuffix: true });

  const formatNotes = (notes, programs) =>
    notes.map((note) => {
      const program = programs.find((p) => p._id === note.growth_program_id);
      return {
        ...note,
        programName: program ? program.title : "General",
        relativeDate: formatRelativeDate(note.createdAt),
      };
    });

  const loadMoreNotes = () => {
    if (filters.currentPage < filters.totalPages) {
      setFilters((prev) => ({ ...prev, currentPage: prev.currentPage + 1 }));
    }
  };

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
    setFilters((prev) => ({ ...prev, currentPage: 1 }));
    fetchNotes();
  };
  const toggleViewDrawer = (note) => {
    setSelectedNote(note);
    setIsViewDrawerOpen(!isViewDrawerOpen);
    // fetchNotes();
  };
  const closeViewDrawer = () => {
    setSelectedNote(null);
    setIsViewDrawerOpen(false);
    fetchNotes();
  };

  return (
    <div>
      <div className="flex justify-between items-center gap-3 md:mx-0 mx-2 mb-6">
        <div className="text-[#141414] text-[14px] font-bold leading-[135%]">
          My Recent Notes
        </div>
        <button
          onClick={toggleDrawer}
          className="inline bg-[#141414] text-white text-[10px] xl:text-[16px] leading-[100%] tracking-[-0.032px] font-medium rounded-[75px] py-[12px] px-[12px] md:px-[24px]"
        >
          + Create New Notes
        </button>
      </div>

      <div className=" p-1 flex justify-between items-center gap-x-10 gap-y-3 flex-col md:flex-row">
      <div className="border border-[#E0E0E0] h-[45px] p-4 flex items-center rounded-[8px] w-full max-w-[468px] ">
          <img
            src={searchIcon}
            alt="search icon"
            className="object-contain  mr-3"
          />
          <input
            placeholder="Search by Note Name"
            type="text"
            className=" text-[12px] md:text-[14px] outline-none bg-transparent leading-[24px] font-normal"
            value={filters.searchQuery}
            onChange={handleSearch}
          />
        </div>
         <div className="shrink-0 md:max-w-[271px] w-full">
         <SelectInput
          className="w-full !py-3 !border-[#E0E0E0] "
          id="program"
          options={[
            { value: "", label: "All" },
            { value: "General", label: "General" },
            ...myPrograms.map((program) => ({
              value: program._id,
              label: program.title,
            })),
          ]}
          value={filters.selectedProgramId}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              selectedProgramId: e.target.value,
            }))
          }
          required
          placeholder="Select Program"
        />
         </div>
      </div>

      <div>
        {filters.loading ? (
          <SkeletonLoader />
        ) : filters?.myNotes.length === 0 ? (
          <EmptyNote toggleDrawer={toggleDrawer} />
        ) : (
          <div className="my-10 grid md:grid-cols-2 gap-[28px]">
            {filters?.myNotes.map((note, index) => (
              <div
                key={`${note?.title}-${index}`}
                className="bg-[#2d63dc] rounded-2xl "
              >
                <div className="bg-white w-full h-full flex justify-between flex-col rounded-2xl border p-4 md:p-[32px] transition-all duration-300 ease-in-out hover:translate-x-[-6px] hover:translate-y-[-6px]">
                  <div className="flex justify-start items-center gap-3 ">
                    <img
                      src={noteIcon}
                      alt="noteIcon"
                      className="object-contain w-[48px] md:w-[48px] h-[40px] md:h-[48px] mr-3"
                    />
                    <div>
                      <h2 className="text-[#141414] text-[16px] md:text-[18px] font-semibold leading-[18px] line-clamp-1">
                        {note.title}
                      </h2>
                      <p className="text-[12px] text-[#B5B8C6] font-medium leading-[12px] mt-2">
                        {" "}
                        {note.relativeDate}{" "}
                      </p>
                    </div>
                  </div>
                  <div className="text-[12px] md:text-[16px] md:leading-[24px] font-normal text-[#7A7A7A] my-4 line-clamp-3">
                    {note.description}
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="bg-[#F2F4F6] rounded-[4px] py-[8px] px-[16px] text-[12px] md:text-[12px]">
                      {note.programName}
                    </div>
                    <div
                      className="flex items-center shrink-0 gap-1"
                      onClick={() => toggleViewDrawer(note)}
                    >
                      <span className="text-[#5278FF] font-medium text-[12px] md:text-[16px] leading-[135%] cursor-pointer inline-block">
                        View Notes
                      </span>
                      <ArrowRight />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {filters.currentPage < filters.totalPages && (
        <div className="text-center mt-4">
          <button
            onClick={loadMoreNotes}
            disabled={filters.loading}
            className={cx?.("py-2 px-4 rounded-full border transition", {
              "border-[#141414] hover:bg-[#141414] hover:text-white":
                !filters.loading,
              "border-[#999] text-[#999] cursor-not-allowed": filters.loading,
            })}
          >
            {filters.loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}

      {isDrawerOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className={`fixed inset-0 bg-black transition-opacity duration-300 ${
              isDrawerOpen ? "bg-opacity-50" : "bg-opacity-0"
            }`}
          ></div>
          <CreateNoteDrawer isOpen={isDrawerOpen} onClose={toggleDrawer} />
        </div>
      )}

      {isViewDrawerOpen && selectedNote && (
        <div className="fixed inset-0 z-50">
          <div
            className={`fixed inset-0 bg-black transition-opacity duration-300 ${
              isViewDrawerOpen ? "bg-opacity-50" : "bg-opacity-0"
            }`}
          ></div>
          <ViewNotesDrawer
            isOpen={isViewDrawerOpen}
            onClose={closeViewDrawer}
            note={selectedNote}
          />
        </div>
      )}
    </div>
  );
};

export default MyNotes;

const EmptyNote = ({ toggleDrawer }) => {
  return (
    <div className="w-[300px] mx-auto flex justify-center items-center flex-col py-14 space-y-5 ">
      <img src={emptyNote} alt="emptyNote" className="object-contain" />
      <h2 className="text-[16px] font-bold leading-[135%]">
        You don't have any notes
      </h2>
      <div className="text-[#525252] text-[14px] font-normal leading-[24px] text-center">
        Currently you don’t have any notes. Please add your notes.
      </div>
      <button
        onClick={toggleDrawer}
        className="inline bg-[#141414] text-white text-[16px] leading-[100%] tracking-[-0.032px] font-medium rounded-[75px] py-[12px] px-[24px]"
      >
        + Create New Notes
      </button>
    </div>
  );
};

const SkeletonLoader = () => {
  return (
    <div className="my-10 grid md:grid-cols-2 gap-[28px]">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="bg-[#e0e0e0] rounded-2xl animate-pulse">
          <div className="bg-white rounded-2xl border p-4 md:p-[32px] transition-all duration-300 ease-in-out">
            <div className="flex justify-start items-center gap-3 ">
              <div className="w-[48px] h-[48px] bg-[#B5B8C6] rounded-full"></div>
              <div className="flex flex-col">
                <div className="w-2/3 h-[18px] bg-[#e0e0e0] rounded mb-2"></div>
                <div className="w-1/2 h-[12px] bg-[#e0e0e0] rounded"></div>
              </div>
            </div>
            <div className="text-[12px] md:text-[16px] font-normal text-[#7A7A7A] my-4">
              <div className="w-full h-[16px] bg-[#e0e0e0] rounded"></div>
            </div>
            <div className="flex justify-between items-center">
              <div className="bg-[#F2F4F6] rounded-[4px] py-[8px] px-[16px] text-[12px] md:text-[16px] w-[100px] h-[16px] "></div>
              <div className="flex items-center gap-3 ">
                <div className="w-20 h-[16px] bg-[#e0e0e0] rounded"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
