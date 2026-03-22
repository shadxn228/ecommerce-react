import React from "react";
import Header from "./component/Header";
import Footer from "./component/Footer";
import Items from "./component/items";
import Categories from "./component/Categories";
import ShowFullItem from "./component/ShowFullItem";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      orders: [],
      currentItems: [],
      items: [
        {
          id: 1,
          title: "Классическая футболка",
          img: "classic-tshirt.jpg",
          desc: "Хлопковая футболка классического кроя. Мягкая, дышащая ткань, идеально подходит для повседневной носки.",
          category: "clothes",
          price: 1290,
        },
        {
          id: 2,
          title: "Кожаный рюкзак",
          img: "leather-backpack.jpg",
          desc: "Натуральная кожа, вместительный, с отделением для ноутбука до 15 дюймов. Регулируемые лямки для комфорта.",
          category: "accessories",
          price: 5490,
        },
        {
          id: 3,
          title: "Беспроводные наушники",
          img: "wireless-headphones.jpg",
          desc: "Шумоподавление, до 30 часов работы, быстрая зарядка. Идеальный звук для музыки и звонков.",
          category: "electronic",
          price: 3990,
        },
        {
          id: 4,
          title: "Керамическая кружка",
          img: "ceramic-mug.jpg",
          desc: "Ручная работа, объем 350 мл. Экологичная глазурь, подходит для микроволновой печи и посудомойки.",
          category: "house",
          price: 890,
        },
        {
          id: 5,
          title: "Спортивные кроссовки",
          img: "sports-sneakers.jpg",
          desc: "Легкая подошва, дышащий верх, амортизация. Подходят для бега и повседневной носки.",
          category: "shoes",
          price: 4590,
        },
        {
          id: 6,
          title: "Шерстяной свитер",
          img: "wool-sweater.jpg",
          desc: "Теплый свитер из мериносовой шерсти, классический крой, идеален для холодного сезона.",
          category: "clothes",
          price: 1290,
        },
        {
          id: 7,
          title: "Кожаный ремень",
          img: "leather-belt.jpg",
          desc: "Натуральная кожа, металлическая пряжка, регулируемая длина. Подходит для повседневной носки.",
          category: "accessories",
          price: 1890,
        },
        {
          id: 8,
          title: "Смарт-часы",
          img: "smartwatch.jpg",
          desc: "Часы с цифровым механизмом. Корпус модели выполнен из алюминия с IPG покрытием. Водозащита WR10 (1 ATM).",
          category: "electronic",
          price: 3990,
        },
        {
          id: 9,
          title: "Спортивная бутылка",
          img: "sports-bottle.jpg",
          desc: "Бутылка для воды PUMA TR Bottle Sportstyle – то, что нужно для тренировок. Верхняя часть закручивается, что обеспечивает защиту от проливания.",
          category: "house",
          price: 890,
        },
        {
          id: 10,
          title: "Кеды",
          img: "sneakers1.jpg",
          desc: "Легкая амортизирующая подошва, дышащий текстиль. Подходят для бега и повседневной носки.",
          category: "shoes",
          price: 4590,
        },
      ],
      showFullItem: false,
      fullItem: {},
    };
    this.state.currentItems = this.state.items;
    this.addToOrder = this.addToOrder.bind(this);
    this.deleteOrder = this.deleteOrder.bind(this);
    this.chooseCategory = this.chooseCategory.bind(this);
    this.onShowItem = this.onShowItem.bind(this);
  }
  render() {
    return (
      <div className="wrapper">
        <Header orders={this.state.orders} onDelete={this.deleteOrder} />
        <Categories chooseCategory={this.chooseCategory} />
        <Items
          onShowItem={this.onShowItem}
          items={this.state.currentItems}
          onAdd={this.addToOrder}
        />

        {this.state.showFullItem && (
          <ShowFullItem
            item={this.state.fullItem}
            onAdd={this.addToOrder}
            onShowItem={this.onShowItem}
          />
        )}
        <Footer />
      </div>
    );
  }

  onShowItem(item) {
    this.setState({ fullItem: item });
    this.setState({ showFullItem: !this.state.showFullItem });
  }

  chooseCategory(category) {
    if (category === "all") {
      this.setState({ currentItems: this.state.items });
      return;
    }
    this.setState({
      currentItems: this.state.items.filter((el) => el.category === category),
    });
  }

  deleteOrder(id) {
    this.setState({ orders: this.state.orders.filter((el) => el.id !== id) });
  }

  addToOrder(item) {
    let isInArray = false;
    this.state.orders.forEach((el) => {
      if (el.id === item.id) {
        isInArray = true;
      }
    });
    if (!isInArray) this.setState({ orders: [...this.state.orders, item] });
  }
}

export default App;
