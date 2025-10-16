import { useState,useEffect } from "react";
import { getAllRoles } from "../../../../services/apiServices"; // Adjust the import path as necessary
function RoleSelect({value,onChange}) {

    const [roles, setRoles] = useState([]);
    useEffect(() => {
        fetchRoles();
    }, []);
    const fetchRoles = async () => {
        try {
        let res = await getAllRoles();
        if (res && res.data && res.data.result) {
          setRoles(res.data.result);
        } else {
          console.error("Failed to fetch roles");
          setRoles([]);
        }
      } catch (error) {
        console.error("Error fetching roles:", error);
        setRoles([]);
      }

    }

    return ( 
        <select
            className="form-select"
            value={value || 0}
            onChange={(e) => onChange(Number(e.target.value))}
        >
            <option value={0}>-- Chọn role --</option>
            {roles && roles.length > 0 &&
                roles.map((role) => {
                    return (
                        <option key={role.id} value={role.id}>
                            {role.name}
                        </option>
                    );
                })}
        </select>
     );
}

export default RoleSelect;