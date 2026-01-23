import React, { Component, ChangeEvent } from "react";
import axios from "axios";
import { User } from "../models/User";
import {
  TextField,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Typography,
  Box,
} from "@mui/material";

interface State {
  users: User[];
  search: string;
  currentPage: number;
}

class UserList extends Component<{}, State> {
  itemsPerPage = 5;

  state: State = {
    users: [],
    search: "",
    currentPage: 1,
  };

  componentDidMount() {
    this.fetchUsers();
  }

  fetchUsers = async () => {
    try {
      const res = await axios.get<User[]>("https://fakestoreapi.com/users");
      this.setState({ users: res.data });
    } catch (err) {
      console.error("Error fetching users:", err);
      this.setState({ users: [] });
    }
  };

  handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ search: e.target.value, currentPage: 1 });
  };

  getFilteredUsers() {
    const { users, search } = this.state;
    return users.filter(
      (u) =>
        `${u.name.firstname} ${u.name.lastname}`
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.username.toLowerCase().includes(search.toLowerCase())
    );
  }

  render() {
    const { search, currentPage } = this.state;
    const filteredUsers = this.getFilteredUsers();
    const start = (currentPage - 1) * this.itemsPerPage;
    const paginated = filteredUsers.slice(start, start + this.itemsPerPage);
    const totalPages = Math.ceil(filteredUsers.length / this.itemsPerPage);

    return (
      <Box>
        {/* Search */}
        <TextField
          label="Search user..."
          value={search}
          onChange={this.handleSearch}
          sx={{ mb: 2, width: "100%" }}
        />

        {/* Table */}
        <Paper sx={{ overflowX: "auto", mb: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Username</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginated.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    {user.name.firstname} {user.name.lastname}
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.username}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        {/* Pagination */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            mt: 2,
          }}
        >
          <Button
            disabled={currentPage === 1}
            onClick={() =>
              this.setState({ currentPage: currentPage - 1 })
            }
          >
            Prev
          </Button>

          <Typography>
            Page {currentPage} of {totalPages}
          </Typography>

          <Button
            disabled={currentPage === totalPages}
            onClick={() =>
              this.setState({ currentPage: currentPage + 1 })
            }
          >
            Next
          </Button>
        </Box>
      </Box>
    );
  }
}

export default UserList;



// import React, { Component, ChangeEvent } from "react";
// import axios from "axios";
// import { User } from "../models/User";

// interface State {
//   users: User[];
//   search: string;
//   currentPage: number;
// }

// class UserList extends Component<{}, State> {
//   state: State = {
//     users: [],
//     search: "",
//     currentPage: 1,
//   };

//   itemsPerPage = 5;

//   componentDidMount() {
//     axios
//       .get<User[]>("https://fakestoreapi.com/users")
//       .then((res) => this.setState({ users: res.data }));
//   }

//   handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
//     this.setState({ search: e.target.value, currentPage: 1 });
//   };

//   render() {
//     const { users, search, currentPage } = this.state;

//     const filtered = users.filter((u) =>
//       `${u.name.firstname} ${u.name.lastname}`
//         .toLowerCase()
//         .includes(search.toLowerCase())
//     );

//     const start = (currentPage - 1) * this.itemsPerPage;
//     const paginated = filtered.slice(start, start + this.itemsPerPage);
//     const totalPages = Math.ceil(filtered.length / this.itemsPerPage);

//     return (
//       <div>
//         <input
//           className="search-box"
//           placeholder="Search user..."
//           value={search}
//           onChange={this.handleSearch}
//         />

//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Username</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginated.map((u) => (
//               <tr key={u.id}>
//                 <td>
//                   {u.name.firstname} {u.name.lastname}
//                 </td>
//                 <td>{u.email}</td>
//                 <td>{u.username}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <div className="pagination">
//           <button
//             disabled={currentPage === 1}
//             onClick={() =>
//               this.setState({ currentPage: currentPage - 1 })
//             }
//           >
//             Prev
//           </button>

//           <span>
//             Page {currentPage} of {totalPages}
//           </span>

//           <button
//             disabled={currentPage === totalPages}
//             onClick={() =>
//               this.setState({ currentPage: currentPage + 1 })
//             }
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     );
//   }
// }

// export default UserList;
