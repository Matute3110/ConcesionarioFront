import { CommonModule } from "@angular/common";
import { Component, HostListener, OnDestroy, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AutoItem } from "../../@core/models/AutoItem";
import { AutoResultado } from "../../@core/models/AutoResultado";
import { SlideItem } from "../../@core/models/SlideItem";

@Component({
  selector: "app-home",
  imports: [RouterLink, CommonModule],
  templateUrl: "./home.html",
  styleUrl: "./home.scss",
})
export class Home implements OnInit, OnDestroy {
  isPageLoading = true;

  currentSlide = 0;
  private carouselTimer: ReturnType<typeof setInterval> | null = null;

  isModalOpen = false;
  isModalLoading = false;

  resumenFiltro = "";
  rangoPrecios = "";
  marcasDisponibles: string[] = [];
  filteredCars: AutoResultado[] = [];

  slides: SlideItem[] = [
    {
      id: "porsche-2019",
      title: "Porsche 911 Panamera",
      description: "Precision y diseno atemporal.",
      imageUrl: "https://media.whatcar.com/wc-image/2023-10/porsche-panamera-front-cornering-1.jpg",
    },
    {
      id: "ferrari-1987",
      title: "Ferrari F-40",
      description: "Rendimiento extremo y diseno iconico.",
      imageUrl: "https://tim-application.online/promo/ttl22d/promo_real1.png",
    },
    {
      id: "bugatti-2016",
      title: "Bugatti Veyron Super Sport",
      description: "Potencia extrema con diseno elegante.",
      imageUrl: "https://www.hdcarwallpapers.com/walls/bugatti_veyron_16_4_super_sport-normal.jpg",
    },
    {
      id: "mustang-2021",
      title: "Ford Mustang Shelby",
      description: "Potencia al extremo y robustez incomparable.",
      imageUrl: "https://bringatrailer.com/wp-content/uploads/2022/07/2021_ford_mustang_shelby-golden-ticket-10-of-125-43218.jpg?fit=940%2C627",
    },
  ];

  autos: Record<string, AutoItem> = {
    "porsche-2019": {
      id: "porsche-2019",
      nombre: "Porsche 911 Panamera",
      marca: "Porsche",
      modelo: "911 Panamera",
      anio: 2019,
      meta: "Sedan · Automatico · 4 plazas",
      descripcion: "Sedan premium de alto rendimiento",
      precio: 180000,
      imagenUrl: "https://media.whatcar.com/wc-image/2023-10/porsche-panamera-front-cornering-1.jpg",
    },
    "ferrari-1987": {
      id: "ferrari-1987",
      nombre: "Ferrari F-40",
      marca: "Ferrari",
      modelo: "F-40",
      anio: 1987,
      meta: "Deportivo · Manual · 2 plazas",
      descripcion: "Superdeportivo iconico",
      precio: 220000,
      imagenUrl: "https://tim-application.online/promo/ttl22d/promo_real1.png",
    },
    "bugatti-2016": {
      id: "bugatti-2016",
      nombre: "Bugatti Veyron Super Sport",
      marca: "Bugatti",
      modelo: "Veyron Super Sport",
      anio: 2016,
      meta: "Hypercar · AWD · 2 plazas",
      descripcion: "Hypercar de altisimo rendimiento",
      precio: 450000,
      imagenUrl: "https://www.hdcarwallpapers.com/walls/bugatti_veyron_16_4_super_sport-normal.jpg",
    },
    "mustang-2021": {
      id: "mustang-2021",
      nombre: "Ford Mustang Shelby",
      marca: "Ford",
      modelo: "Mustang Shelby",
      anio: 2021,
      meta: "Deportivo · Automatico · 4 plazas",
      descripcion: "Muscle car de alto desempeno",
      precio: 120000,
      imagenUrl: "https://bringatrailer.com/wp-content/uploads/2022/07/2021_ford_mustang_shelby-golden-ticket-10-of-125-43218.jpg?fit=940%2C627",
    },
  };

  ngOnInit(): void {
    this.poblarMarcas();
    this.pintarRangoPrecios();

    setTimeout(() => {
      this.isPageLoading = false;
    }, 700);

    this.startAuto();
  }

  ngOnDestroy(): void {
    this.stopAuto();
  }

  nextSlide(): void {
    this.goTo(this.currentSlide + 1);
    this.startAuto();
  }

  prevSlide(): void {
    this.goTo(this.currentSlide - 1);
    this.startAuto();
  }

  goToSlide(index: number): void {
    this.goTo(index);
    this.startAuto();
  }

  private goTo(newIndex: number): void {
    const len = this.slides.length;
    this.currentSlide = (newIndex + len) % len;
  }

  private startAuto(): void {
    this.stopAuto();
    this.carouselTimer = setInterval(() => {
      this.goTo(this.currentSlide + 1);
    }, 4500);
  }

  private stopAuto(): void {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
      this.carouselTimer = null;
    }
  }

  openResults(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const fd = new FormData(form);

    const marca = String(fd.get("marca") || "").trim();
    const tipo = String(fd.get("tipo") || "").trim();
    const presupuestoRaw = String(fd.get("presupuesto") || "").trim();

    if (!marca && !tipo && !presupuestoRaw) {
      window.alert("Debes ingresar al menos un criterio: marca, tipo o presupuesto maximo.");
      return;
    }

    const presupuesto = this.presupuestoNumero(presupuestoRaw);
    if (presupuestoRaw && presupuesto <= 0) {
      window.alert("Ingresa un presupuesto maximo valido.");
      return;
    }

    this.isModalOpen = true;
    this.isModalLoading = true;
    this.filteredCars = [];
    this.resumenFiltro = "Buscando autos ideales...";

    setTimeout(() => {
      const resultados = Object.values(this.autos).filter((auto) => {
        const okMarca = this.coincideMarca(auto, marca);
        const okTipo = this.coincideTipo(auto, tipo);
        const okPresupuesto = presupuestoRaw ? auto.precio <= presupuesto : true;
        return okMarca && okTipo && okPresupuesto;
      });

      resultados.sort((a, b) => a.precio - b.precio);

      this.filteredCars = resultados.map((auto) => ({
        id: auto.id,
        marca: auto.marca,
        modelo: auto.modelo,
        anio: auto.anio,
        precio: auto.precio,
        imagenUrl: auto.imagenUrl,
        a: "", // Asigna un valor adecuado para 'a' según tu modelo
        ano: auto.anio // Asume que 'ano' corresponde a 'anio'
      }));

      this.resumenFiltro = `Resultados: ${this.filteredCars.length} auto(s) encontrados`;
      this.isModalLoading = false;
    }, 800);
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  @HostListener("document:keydown", ["$event"])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (event.key === "Escape" && this.isModalOpen) {
      this.closeModal();
      return;
    }

    if (event.key === "ArrowRight") {
      this.nextSlide();
    }

    if (event.key === "ArrowLeft") {
      this.prevSlide();
    }
  }

  private normalizarTexto(valor: unknown): string {
    return String(valor || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  private capitalizar(txt: string): string {
    return txt ? txt.charAt(0).toUpperCase() + txt.slice(1) : "";
  }

  private presupuestoNumero(valor: string): number {
    return Number(String(valor || "").replace(/[^\d]/g, "")) || 0;
  }

  private formatearMoneda(valor: number): string {
    return new Intl.NumberFormat("es-VE", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(valor);
  }

  private obtenerRangoPrecios(): { min: number; max: number } | null {
    const precios = Object.values(this.autos).map((auto) => auto.precio).filter((n) => n > 0);

    if (!precios.length) return null;

    return {
      min: Math.min(...precios),
      max: Math.max(...precios),
    };
  }

  private poblarMarcas(): void {
    this.marcasDisponibles = [
      ...new Set(Object.values(this.autos).map((a) => this.capitalizar(this.normalizarTexto(a.marca)))),
    ].sort();
  }

  private pintarRangoPrecios(): void {
    const rango = this.obtenerRangoPrecios();
    if (!rango) {
      this.rangoPrecios = "No hay precios disponibles en el inventario.";
      return;
    }

    this.rangoPrecios = `Rango disponible: ${this.formatearMoneda(rango.min)} - ${this.formatearMoneda(rango.max)}`;
  }

  private coincideMarca(auto: AutoItem, marcaBuscada: string): boolean {
    if (!marcaBuscada) return true;
    const marca = this.normalizarTexto(marcaBuscada);
    return this.normalizarTexto(auto.marca).includes(marca);
  }

  private coincideTipo(auto: AutoItem, tipoBuscado: string): boolean {
    if (!tipoBuscado) return true;

    const tipo = this.normalizarTexto(tipoBuscado);
    const texto = this.normalizarTexto(`${auto.nombre} ${auto.meta} ${auto.descripcion || ""}`);

    if (tipo === "suv") return /suv|crossover|urus|cr-v|cx-5|tucson|sportage|seltos|tracker|ecosport|qashqai|tiguan|rav4|compass|vitara/.test(texto);
    if (tipo === "sedan") return /sedan|k5|camry|corolla|civic|accord|sentra|elantra|model 3/.test(texto);
    if (tipo === "pickup") return /pickup|ranger|hilux|frontier/.test(texto);
    if (tipo === "deportivo") return /ferrari|lamborghini|bugatti|superdeportivo|hypercar|coupe|huracan|chiron|veyron|f-40|488|mustang/.test(texto);

    return true;
  }
}