import {Subscription} from 'rxjs';

export const UnSubscribe = function (): ClassDecorator {
  return (constructor) => {
    const origin = constructor.prototype.ngOnDestroy;

    constructor.prototype.ngOnDestroy = function () {
      if (origin) {
        origin()
      }
      for (let key in this) {
        const v = this[key]

        if (v instanceof Subscription) {
          v.unsubscribe()
        }
      }
    }
  }
}
