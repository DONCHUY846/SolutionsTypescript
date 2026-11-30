//
// This is only a SKELETON file for the 'Bank Account' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

 export class BankAccount {
  #isOpen;
  #currentMoney = 0;
  constructor() {}


  open() {
    if(!this.#isOpen){
      return this.#isOpen = true;
    }
    throw new ValueError
  }

  close() {
    if(this.#isOpen){
      this.#currentMoney = 0
      return this.#isOpen = false;
    }
    throw new ValueError
  }


  deposit(money) {
    if (money < 0) {
      throw new ValueError();
    }
    if (this.#isOpen) {
      return (this.#currentMoney = this.#currentMoney + money);
    }

    throw new ValueError();
  }

  withdraw(money) {
    
    if (money > this.#currentMoney || money < 0)  {
      throw new ValueError();
    }
    if (this.#isOpen) {
      return this.#currentMoney = this.#currentMoney - money;
    }

    throw new ValueError
  }

  get balance() {
    if (this.#isOpen) {
      return this.#currentMoney;
    }
    throw new ValueError();
  }
}


 export class ValueError extends Error {
  constructor() {
    super('Bank account error');
  }
}
