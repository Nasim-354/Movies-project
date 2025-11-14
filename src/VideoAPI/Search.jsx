import React, { useEffect, useState } from "react";

const Search = ({ sendOnchange }) => {
  const [userSearch, setUserSearch] = useState("");
  const onChangeHandel = (e) => {
    setUserSearch(e.target.value);
  };
  useEffect(() => {
    sendOnchange(userSearch);
  }, [userSearch]);
  return (
    <div style={{ textAlign: "center", marginBottom:"10px" }}>
      <input
        style={{ padding: "8px 5px", borderRadius: "5px" }}
        type="search"
        name=""
        id=""
        placeholder="searching..."
        onChange={onChangeHandel}
      />
    </div>
  );
};

export default Search;
