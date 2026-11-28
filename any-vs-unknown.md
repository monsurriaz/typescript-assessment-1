# Understanding `any`, `unknown` and `never` in TypeScript 

## Introduction
TypeScript was created for solving a problem that JavaScript never solved. It's explicitly add data type for any data. There are many types in TS, among them any and unknown is called Top level type and never is bottom level type.

```
let name: string = "Riaz"
let age: number = 26
let isStudent: boolean = true
```

As you can see, each variable has a data type explicitly. But any, unknown and never are different from normal data type. 

### Understanding `any`
Before moving to `any` let's understand how TS works. TS has a compiler tsc which is continuously check wheather the written code is followed apporoprite types or not. `any` bypass that type checking.

```
let value: any = "Hello World" // assigned a string.

// Now add different type of data inside value
value = 123; // valid
value = true; // valid
value = {name: "Riaz" };  // valid
```

There will be no compile-time error. Infact doing operation on variable value will allow without checking the availability.

```
let value: any = "Riaz"

value.toUpperCase();
value.toFixed(2);
```

As you can see, toUpperCase() is a valid method on string but toFixed is only for number. But by using `any` type, it don't check type and allow to do any operation without checking type. It's the biggest issue of using `any` type.

### Understanding 'unknown'
Unknown is also a broader type but it block any operation on any value without confirming the data type.

```
let value: unknown = "Riaz"

value.toUpperCase(); // Compile error
```

Although value is set to string and toUpperCase() is a valid method, but without confirm, unknown type don't allow it. To make an operation, it needs to type narrowing. 

```
if(typeof value === "string") {
  value.toUpperCase();  // valid
}
```

by using typeof, TS now understand value is a string and allow to do operation. It's called `Type Narrowing`. It's the biggest advantage of using unknown type.


### Understanding `never`
never is an interesting type which represent a type that never happens.

```
function doSomething():never {
  while(true) {
    // some work
  }
}
```

Here the while loop is an infinity loop and doSomething function will never terminate and it never return anything from this function. 


# Why is unknown always preferred over any?
As we already discuss that `any` is like super flexiable that allow anyone to do anything and unknown don't allow anyone to do anything before confirming type.

let's imagine an example:
```
// any
let response: any = await fetchData();
console.log(response.name);

// unknown
let response2: unknown = await fetchData();

if(
  typeof response2 === "object" && 
  response2 != null && 
  "name" in response2
) {
  console.log(response2.name);
}
```

We don't know if response is a object or null or name is a key of response, but we try to access name. Which might result an undefined error in runtime.

On the other hand, by using `unknown`, we make sure `response2` is a valid object and checking all the necessary stuff then try to access property. It's a runtime error prevent way. That's why unknown is more preferred over any.
