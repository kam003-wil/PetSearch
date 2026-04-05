import React, {useState} from 'react';
import pets from "./data";

function PetList() {
    const [search, setSearch] = useState("");

    const filteredPets = search ? pets.filter((pet) =>
        pet.animal.toLowerCase().includes(search.toLowerCase())
    ) : [];

    /* Original, would show table of all animals at start before filtering by search. Either works depending on what is needed
    const filteredPets = pets.filter((pet) => 
        pet.animal.toLowerCase().includes(search.toLowerCase())
    );
    */

    return (
        <div className="container mt-4">
            <h3 className="mb-3">
                Search for your favorite animal such as dog, cat, bear or fish
            </h3>
            <input
                type="text"
                className="form-control mb-4"
                placeholder="Search for an animal..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Specialty</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredPets.map((pet) => (
                        <tr key={pet.id}>
                            <td>
                                <img src={pet.image} style={{ width: "100px" }} />
                            </td>
                            <td>{pet.name}</td>
                            <td>{pet.specialty}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {search === "" && (
                <p className="text-muted">Please enter a search term.</p> // Shows this message when search is empty
            )}
        </div>
    );
}

export default PetList;