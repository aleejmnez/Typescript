type Tclan = 'TypesScript AM'| 'Node Nest AM' | 'Node Nest PM' | 'C# .Net PM'| 'Java + Springboot'

interface Icoder {
    firstname: string;
    lastname:string;
    email:string;
    identification:string;
    clan: Tclan;
    birthdayDate: string; // coloco string en birhdaydate para que no me lanse error
    phoneNumber?: string; // el signo de ? significa que no es obligatorio

}



const coder = {
    firstname: 'Beckam',
    lastname: 'Messi',
    email: 'beckammesii@riwi.io',
    clan: 'TypesScript AM',
    birthdayDate: '10/10/1999',
    phoneNumber: '3136525630'
}


