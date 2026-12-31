/* eslint-disable @typescript-eslint/no-deprecated */
import { of, Subject } from 'rxjs';
import { multicast } from 'rxjs/operators';

const o1 = of(1, 2, 3);

const o2 = multicast(() => new Subject<number>())(o1);

o2.subscribe((n) => {
	console.log(n);
});
o2.connect();
