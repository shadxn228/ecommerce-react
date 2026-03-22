import React, { Component } from "react";

export class Categories extends Component {
  constructor(props) {
    super(props);
    this.state = {
      categories: [
        {
          key: "all",
          name: "Все",
        },
        {
          key: "clothes",
          name: "Одежда",
        },
        {
          key: "accessories",
          name: "Аксессуары",
        },
        {
          key: "electronic",
          name: "Электроника",
        },
        {
          key: "house",
          name: "Дом",
        },
        {
          key: "shoes",
          name: "Обувь",
        },
      ],
    };
  }
  render() {
    return (
      <div className="categories">
        {this.state.categories.map((el) => (
          <div key={el.key} onClick={() => this.props.chooseCategory(el.key)}>
            {" "}
            {el.name}
          </div>
        ))}
      </div>
    );
  }
}

export default Categories;
