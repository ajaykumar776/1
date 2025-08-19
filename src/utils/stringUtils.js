


 export const getInitials = (name) => {
    const nameArray = name.split(" "); 
    const firstNameInitial = nameArray[0].charAt(0)?.toUpperCase(); 
    const lastNameInitial = nameArray.length > 1 ? nameArray[1]?.charAt(0)?.toUpperCase() : ""; 
    return firstNameInitial + lastNameInitial; 
  };