import { PedidoProducto } from "../../pedido/entities/pedidoproducto.entity";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('Productos')

export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type:'varchar', length:100})  
    nombre: string;

    @Column({type:'decimal', precision:1000, scale:2})
    precios: number;

    @Column({type:'int'})
    stock: number;

    @Column({type:'varchar', length:255, nullable:true})
    image: string;

    @Column({type:'text', nullable:true})
    descripción: string;

    @Column({type:'boolean', default:true})
    estado: boolean;
   
    @ManyToOne(()=>Categoria, (cat)=>cat.producto)
    categoria: Categoria;

    @OneToMany(()=>PedidoProducto,pedprod=>pedprod.producto)
    pedidoProducto: PedidoProducto[];
}
