class ConsoleColor {
  constructor() {
    this.styles = {
      success: "color: white; background-color: #144842; font-weight: bold;",
      failed: "color: white; background-color: #6D2C40; font-weight: bold;",
      warning: "color: white; background-color: #67350A; font-weight: bold;",
      module: "color: white; background-color: #463A6E; font-weight: bold;",
      event: "color: white; background-color: #184559; font-weight: bold;",
      reset: "color: unset; background-color: unset; font-weight: unset;",
    };
  }

  success(text) {
    console.log(`%c<   ${text}   >`, `${this.styles.success}`);
  }

  failed(text) {
    console.log(`%c<   ${text}   >`, `${this.styles.failed}`);
  }

  warning(text) {
    console.log(`%c<   ${text}   >`, `${this.styles.warning}`);
  }

  module(text) {
    console.log(`%c<   ${text}   >`, `${this.styles.module}`);
  }

  event(text) {
    console.log(`%c<   ${text}   >`, `${this.styles.event}`);
  }

  normal(text) {
    console.log(`%c<   ${text}   >`, `${this.styles.reset}`);
  }
}

module.exports = ConsoleColor;
