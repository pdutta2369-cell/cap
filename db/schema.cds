entity Student
{
    key ID : Integer;
    Name : String;
    Age : Integer;
    Class : String;
    School : String;
}

entity School
{
    key ID : Integer;
    Name : String(100);
    Address : String;
    newProperty : String(100);
}
