// B3 Object-Oriented Programming (examples in Python)
(function () {
  const { add, mc, tf, fill, match, order } = window.DAY1_BANK;

  /* ---------------- B3.1 Fundamentals of OOP for a Single Class ---------------- */
  add('B3.1', [
    mc('B3.1.1', 'What is object-oriented programming (OOP)?',
      ['Writing code for classes of objects, so many objects can be created from one code base', 'Writing a program as one long list of instructions', 'Programming only with graphics', 'Storing data in tables with rows and columns'],
      'A class is written once and used as a template for as many objects as needed.'),
    match('B3.1.1', 'Match each OOP term to its meaning', [
      ['Class', 'The template that objects are created from'],
      ['Object', 'One instance created from a class'],
      ['Attribute', 'A property or characteristic of an object'],
      ['Method', 'Something an object can do'],
    ], 'Attributes describe an object; methods are its behaviours.'),
    mc('B3.1.1', 'A Car class has colour, brand and speed. Which of these would be a method?',
      ['accelerate()', 'colour', 'brand', 'speed'],
      'Methods are actions; colour, brand and speed are attributes.'),
    mc('B3.1.1', 'Which OOP advantage restricts direct access to some of an object’s data, preventing accidental changes?',
      ['Encapsulation', 'Code reusability', 'Overhead', 'Overuse'],
      'Encapsulation hides data inside the object; other code changes it only through methods.'),
    fill('B3.1.1', 'Code ___ is an advantage of OOP: a class written once can be used many times.', 'reusability', ['complexity', 'overhead', 'encryption'],
      'Other advantages include increased modularity, encapsulation and keeping large projects manageable.'),
    mc('B3.1.1', 'Which of these is a drawback of OOP?',
      ['It can make small problems unnecessarily complex', 'It makes code impossible to reuse', 'It prevents encapsulation', 'It cannot be used for large projects'],
      'For small tasks, a simple procedural approach is often enough.'),
    mc('B3.1.1', 'Which of these is NOT an advantage of OOP?',
      ['Extra overhead in time and memory', 'Increased modularity', 'Code reusability', 'Encapsulation'],
      'Overhead is a drawback: objects add extra time and space requirements.'),
    order('B3.1.2', 'Put the sections of a UML class diagram in order, from top to bottom', [
      'Class name',
      'Attributes',
      'Methods',
    ], 'For example: BankAccount, then name and balance, then deposit() and withdraw().'),
    mc('B3.1.2', 'In a UML class diagram, what does the − sign in “− balance: float” mean?',
      ['The attribute is private', 'The attribute is public', 'The value is negative', 'The attribute is deleted'],
      '− means private (only accessible inside the class); + means public.'),
    mc('B3.1.2', 'In the UML line “+ deposit(float): void”, what does void mean?',
      ['The method returns nothing', 'The method returns a float', 'The method is private', 'The method takes no parameters'],
      'The type after the colon is the return type. deposit takes a float and returns nothing.'),
    fill('B3.1.2', 'In a UML class diagram, the constructor has the same name as the ___.', 'class', ['attribute', 'object', 'module'],
      'For example, the BankAccount class has the constructor + BankAccount(name).'),
    mc('B3.1.4', 'What is instantiation?',
      ['The line of code that creates a new object from a class', 'Deleting an object', 'Writing the attributes of a class', 'Converting a string to an integer'],
      'Each instantiation creates a new, separate object based on the class template.'),
    mc('B3.1.4', 'What does a constructor do?',
      ['Runs automatically when an object is created and sets up its attributes', 'Deletes the object when it is no longer needed', 'Prints the object to the screen', 'Copies a class into another class'],
      'The constructor initialises the new object.'),
    fill('B3.1.4', 'In Python, the constructor method is called ___.', '__init__', ['__main__', 'self', '__str__'],
      'For example: def __init__(self, name):'),
    mc('B3.1.4', 'What does this line of code do?',
      ['Creates a new BankAccount object called my_account', 'Defines the BankAccount class', 'Deletes the account called ana', 'Calls the deposit method'],
      'Calling the class like a function instantiates an object and runs its constructor.', { code: "my_account = BankAccount('ana')" }),
    mc('B3.1.4', 'What does this program print?',
      ['70', '50', '20', '0'],
      'The constructor sets balance to 0, then two deposits add 50 and 20.',
      { code: `class BankAccount:
    def __init__(self, name):
        self.name = name
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

acc = BankAccount('ana')
acc.deposit(50)
acc.deposit(20)
print(acc.balance)` }),
    tf('B3.1.4', 'Two objects created from the same class share the same attribute values.', false,
      'Each object has its own copy of the attributes, so changing one does not change the other.'),
  ]);
})();
