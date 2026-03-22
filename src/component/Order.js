import React, { Component } from "react";
import { FaTrash } from "react-icons/fa";

export class Order extends Component {
  render() {
    return (
      <div>
        <div className="item">
          <img src={"./img/" + this.props.item.img} alt="product-card" />
          <h2> {this.props.item.title} </h2>
          <b> {this.props.item.price} RUB </b>
          <FaTrash
            className="delete-icon"
            onClick={() => this.props.onDelete(this.props.item.id)}
          />
        </div>
        <hr />
      </div>
    );
  }
}

export default Order;
