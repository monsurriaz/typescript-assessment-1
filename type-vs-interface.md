# Type Vs Interface 
## Introductions:

Type alias is a object's blue print. It makes a structure and data type for its properties. On the other hand, interface also provide a structure for a object. But both type and interface have some difference.

## Difference:

### 1. Declaration Merging

In interface, if you decalre multiple interface using same name, then the final interface will be the combination of all the properties of all same name interface.

Example:
```
interface Member {
  name: string;
}

interface Member {
  age: number;
}
```

Now the structure will be:

```
interface Member {
  name: string;
  age: number;
}
```

But type alias don't allow it. using same name will throw a `Duplicate identifier error`

```
type User = {
  name: string;
}

type User = {
  age: number;
}
```

It will be Duplicate identifier error.

### 2. Union Types

Just like a literal type, by using type we can create union of literal type and value must be any of them.

```
type AcceptedLanguage = "bangla" | "english"

let language : AcceptedLanguage;

language = "bangla"; // valid
language = "hindi"; // Error 
```

But there's no way by interface.
```
interface AcceptedLanguage {
  // Cannot directly represent "bangla" | "english"
}
```

### 3. Intersection Types

By using Type, we can combine multiples.
```
type User = {
  name: string;
}
type Admin = {
  role: string;
}

type AdminUser = User & Admin

// Now the AdminUser type get the properties of both types.

const adminUser: AdminUser = {
  name: "Riaz",
  role: "Admin"
}
```

Interface also allow it by extends

```
interface User {
  name: string;
}

interface Admin extends User {
  role: string;
}
```

## Conclusion
Although both type and interface define structure but in a developer sence, type is more flexiable, and interface is good for making structure of object. Rest of the use, type is the best.
