"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import supabase from "@/lib/db";
import type { IMenu } from "@/types/menu";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Home = () => {
  const [menus, setMenus] = useState<IMenu[]>([]);

  useEffect(() => {
    const fetchMenus = async () => {
      const { data, error } = await supabase.from("menus").select("*");

      if (error) {
        console.log("error : ", error);
      } else {
        setMenus(data);
      }
    };

    fetchMenus();
  }, [supabase]);

  return (
    <div className="container py-8 mx-auto">
      <h1 className="mb-4 text-3xl font-bold">Menu</h1>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {menus.map((menu: IMenu) => (
          <Card key={menu.id}>
            <CardContent>
              <Image
                src={menu.image}
                alt={menu.name}
                width={200}
                height={200}
                className="w-full h-[30vh] object-cover rounded-lg"
              />
              <div className="flex justify-between mt-4">
                <div>
                  <h4 className="text-xl font-semibold">{menu.name}</h4>
                  <p>{menu.category}</p>
                </div>
                <p className="text-2xl font-semibold">${menu.price}.00</p>
              </div>
            </CardContent>
            <CardFooter>
              <Link href={`/menu/${menu.id}`} className="w-full">
                <Button className="w-full font-bold">Detail Menu</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Home;
