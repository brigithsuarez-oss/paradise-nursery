const groups=[
 ['Follaje tropical',[['Monstera',24],['Calathea',18],['Filodendro',19],['Alocasia',22],['Ficus elastica',26],['Aglaonema',17]]],
 ['Aromáticas',[['Lavanda',12],['Menta',8],['Romero',10],['Albahaca',9],['Toronjil',11],['Orégano',8]]],
 ['Fácil cuidado',[['Sansevieria',20],['Zamioculca',25],['Pothos',13],['Aloe vera',14],['Haworthia',11],['Echeveria',10]]]
];
export const categories=groups.map(([name,plants],g)=>({name,plants:plants.map(([name,price],i)=>({id:g*6+i+1,name,price,thumbnail:import.meta.env.BASE_URL+'plants/plant-'+(g*6+i+1)+'.svg'}))}));
export const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
