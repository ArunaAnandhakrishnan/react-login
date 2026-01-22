import React, { Component, ChangeEvent } from "react";
import axios from "axios";
import { Product } from "../models/Product";

import {
  TextField,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Typography,
  withStyles,
} from "@material-ui/core";

interface State {
  products: Product[];
  search: string;
  currentPage: number;
}

const styles: any = {
  searchBox: {
    marginBottom: 20,
    width: "100%",
  },
  tableWrapper: {
    overflowX: "auto",
    marginBottom: 20,
  },
  pagination: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
};


class ProductList extends Component<any, State> {
  itemsPerPage = 5;

  state: State = {
    products: [],
    search: "",
    currentPage: 1,
  };

componentDidMount() {
  axios
    .get<Product[]>("https://fakestoreapi.com/products")
    .then((res) => {
      this.setState({ products: res.data });
    })
    .catch((error) => {
      console.error("Failed to fetch products", error);
      this.setState({ products: [] });
    });
}

  handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ search: e.target.value, currentPage: 1 });
  };

  getFilteredProducts() {
    const { products, search } = this.state;
    return products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  render() {
    const { currentPage, search } = this.state;
    const { classes } = this.props;
    const filteredProducts = this.getFilteredProducts();

    const startIndex = (currentPage - 1) * this.itemsPerPage;
    const paginatedProducts = filteredProducts.slice(
      startIndex,
      startIndex + this.itemsPerPage
    );

    const totalPages = Math.ceil(filteredProducts.length / this.itemsPerPage);

    return (
      <div>
        <TextField
        className={classes.searchBox}
        label="Search product..."
        value={search}
        onChange={this.handleSearch}
        />
        <Paper className={classes.tableWrapper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Price (₹)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.title}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        <div className={classes.pagination}>
          <Button
            variant="contained"
            color="primary"
            disabled={currentPage === 1}
            onClick={() => this.setState({ currentPage: currentPage - 1 })}
          >
            Prev
          </Button>

          <Typography variant="body1">
            Page {currentPage} of {totalPages}
          </Typography>

          <Button
            variant="contained"
            color="primary"
            disabled={currentPage === totalPages}
            onClick={() => this.setState({ currentPage: currentPage + 1 })}
          >
            Next
          </Button>
        </div>
      </div>
    );
  }
}

export default withStyles(styles)(ProductList);


// import React, { Component, ChangeEvent } from "react";
// import axios from "axios";
// import { Product } from "../models/Product";

// interface State {
//   products: Product[];
//   search: string;
//   currentPage: number;
// }

// class ProductList extends Component<{}, State> {
//   state: State = {
//     products: [],
//     search: "",
//     currentPage: 1,
//   };

//   itemsPerPage = 5;

//   componentDidMount() {
//     axios
//       .get<Product[]>("https://fakestoreapi.com/products")
//       .then((res) => this.setState({ products: res.data }));
//   }

//   handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
//     this.setState({ search: e.target.value, currentPage: 1 });
//   };

//   render() {
//     const { products, search, currentPage } = this.state;

//     const filtered = products.filter((p) =>
//       p.title.toLowerCase().includes(search.toLowerCase())
//     );

//     const start = (currentPage - 1) * this.itemsPerPage;
//     const paginated = filtered.slice(start, start + this.itemsPerPage);
//     const totalPages = Math.ceil(filtered.length / this.itemsPerPage);

//     return (
//       <div>
//         <input
//           className="search-box"
//           placeholder="Search product..."
//           value={search}
//           onChange={this.handleSearch}
//         />

//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Category</th>
//               <th>Price (₹)</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginated.map((p) => (
//               <tr key={p.id}>
//                 <td>{p.title}</td>
//                 <td>{p.category}</td>
//                 <td>{p.price}</td>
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

// export default ProductList;
