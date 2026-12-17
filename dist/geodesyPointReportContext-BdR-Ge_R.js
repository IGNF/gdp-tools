import e from "ol/Feature";
import t from "ol/style/Circle";
import n from "ol/style/Fill";
import r from "ol/style/Icon";
import i from "ol/style/Stroke";
import a from "ol/style/Style";
import o from "ol/geom/Point";
import s from "ol/layer/Group";
import { easeOut as c } from "ol/easing";
import { listen as l, unlistenByKey as u } from "ol/events";
import d from "ol-ext/interaction/SelectCluster";
import f from "ol-ext/util/getVectorContext.js";
import ee from "ol-ext/util/getVectorContextStyle.js";
import p from "ol/layer/Vector";
import { getUid as m } from "ol/util";
import te from "ol-ext/overlay/Popup.js";
import h from "ol-ext/overlay/PopupFeature.js";
import g from "ol/format/GeoJSON";
import _ from "ol/layer/Tile";
import "ol-ext/overlay/Popup.css";
import v from "ol/source/Vector";
import { toLonLat as y, transform as ne, transformExtent as re } from "ol/proj";
import ie from "ol/style/Text";
import { bbox as ae } from "ol/loadingstrategy";
import oe from "ol/source/Cluster";
import se from "ol-ext/layer/AnimatedCluster";
import ce from "ol/format/WKT";
import le from "ol/source/TileWMS";
import ue from "ol/TileState";
import { unByKey as de } from "ol/Observable";
// src/constants/wms.ts
var fe = "geodesyGroup", b = "geodesyLayerId", pe = "https://data.geopf.fr/wms-v/ows", me = "1.0.0-beta.11", x = [
	{
		id: "RBF",
		wmsLayer: "IGNF_GEODESIE-RBF",
		style: "default-style-IGNF_GEODESIE-RBF",
		title: "Réseau de base (RBF)",
		shortLabel: "RBF"
	},
	{
		id: "RDF",
		wmsLayer: "IGNF_GEODESIE-RDF",
		style: "default-style-IGNF_GEODESIE-RDF",
		title: "Réseau de détail (RDF)",
		shortLabel: "RDF"
	},
	{
		id: "RN",
		wmsLayer: "IGNF_GEODESIE-RN",
		style: "default-style-IGNF_GEODESIE-RN",
		title: "Nivellement",
		shortLabel: "RN"
	},
	{
		id: "GRAVI",
		wmsLayer: "IGNF_GEODESIE-GRAV",
		style: "default-style-IGNF_GEODESIE-GRAV",
		title: "Gravimétrie",
		shortLabel: "GRAVI"
	},
	{
		id: "TOUT",
		wmsLayer: "GEODESIE_DATA",
		style: "default-style-GEODESIE_DATA",
		title: "Toutes les données géodésiques",
		shortLabel: "Toutes"
	}
], S = "TOUT", he = x.filter((e) => e.id !== S).map((e) => e.id), ge = x.filter((e) => e.id !== S), _e = [S], et = x.map((e) => e.id), tt = x[0].wmsLayer, nt = x[0].style, rt = "https://data.geopf.fr/annexes/geodesie/gdp/GDP_RGP2.txt", it = [
	"nom",
	"cadence",
	"commune",
	"reseaux",
	"longitude",
	"latitude",
	"hauteur",
	"info",
	"dispo"
], at = [{
	id: "GDP_RGP2",
	title: "Stations GNSS permanentes (RGP)",
	shortLabel: "RGP",
	url: rt,
	format: "gdp-rgp2",
	attributeKeys: it,
	titleKeys: ["nom", "commune"]
}], ot = at.map((e) => e.id), st = "https://data.geopf.fr/private/wfs", ct = "https://data.geopf.fr/wfs", lt = st, ut = [{
	id: "DATA_GEOD",
	typeName: "GEODESIE:data_geod",
	title: "Données géodésiques (WFS)",
	shortLabel: "Data géod",
	wfsUrl: ct,
	requiresApiKey: !1,
	outputFormat: "application/json",
	responseFormat: "geojson",
	version: "2.0.0",
	bboxOrder: "latLon",
	bboxCrs: "urn:ogc:def:crs:EPSG::4326"
}, {
	id: "GDP",
	typeName: "GEODESIE_GDP:gdp_point",
	title: "Points GDP",
	shortLabel: "GDP",
	wfsUrl: st,
	requiresApiKey: !0,
	outputFormat: "application/json",
	responseFormat: "geojson",
	version: "2.0.0",
	bboxOrder: "latLon"
}], dt = ut.map((e) => e.id), C = "geodesyLayerKind";
function ft(e, t) {
	return !e.requiresApiKey || !!t?.trim();
}
function pt(e, t) {
	return e.wfsUrl || t;
}
// src/style/geodesyWfsPictoStyle.ts
var mt = "https://data.geopf.fr/annexes/geodesie/symbol";
function w(e) {
	if (e == null) return;
	let t = String(e).trim();
	return t ? t.toUpperCase() : void 0;
}
function ht(e, t) {
	let n = e[t];
	if (n) return n;
	let r = t.toLowerCase();
	for (let [t, n] of Object.entries(e)) if (t.toLowerCase() === r) return n;
}
var gt = new a({ image: new t({
	radius: 5,
	fill: new n({ color: "rgba(38, 165, 129, 0.85)" }),
	stroke: new i({
		color: "#ffffff",
		width: 1.5
	})
}) });
function _t(t, n = {}) {
	let i = n.fallbackStyle ?? gt, o = n.pictoProperty ?? "picto", s = n.iconScale ?? 1, c = /* @__PURE__ */ new Map();
	return (n) => {
		if (!(n instanceof e)) return i;
		let l = function(e) {
			return w(e);
		}(n.get(o));
		if (!l) return i;
		let u = function(e, t) {
			return ht(e, t);
		}(t, l);
		if (!u) return i;
		let d = c.get(l);
		if (d) return d;
		let f = new a({ image: new r({
			src: u,
			scale: s,
			crossOrigin: "anonymous"
		}) });
		return c.set(l, f), f;
	};
}
function en(e, t) {
	return t === void 0 ? e && Object.keys(e).length > 0 ? _t(e) : gt : t;
}
function tn(e) {
	return typeof e == "function" ? e : () => e;
}
function nn(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.wfsLayerIds) {
		let r = e.wfsPictoUrlMaps[n];
		t.set(n, tn(en(r)));
	}
	return (e, n) => {
		let r = e.get(b), i = r ? t.get(r) : void 0;
		return i ? i(e, n) : gt;
	};
}
function rn(e) {
	let t = nn(e);
	return (e, n) => {
		if (e.get("selectclusterlink")) return [];
		let r = e.get("features")?.[0] ?? e;
		return t(r, n);
	};
}
// src/constants/geodesyPictoUrls.ts
var T = (e) => `${mt}/${e}`;
function an(e) {
	let t = {};
	for (let n of Object.values(e)) n && Object.assign(t, n);
	return t;
}
function on(e, t = {}) {
	let n = w(e);
	if (!n) return;
	let r = t.pictoUrlMaps ?? E;
	if (t.layerId) {
		let e = r[t.layerId];
		if (e) {
			let t = ht(e, n);
			if (t) return t;
		}
	}
	return ht(an(r), n);
}
var sn = {
	PT_RN_GOOD: T("rn_bon_15.gif"),
	PT_RN_BAD: T("rn_bad_15.gif"),
	PT_RN_DEL: T("rn_del_15.gif"),
	PT_RN_TRIPLET_GOOD: T("rn_triplet_15.gif"),
	PT_RN_TRIPLET_BAD: T("rn_triplet_15.gif"),
	PT_RN_TRIPLET_DEL: T("rn_triplet_15.gif"),
	PT_RDF_GOOD: T("rdf_bon_15.gif"),
	PT_RDF_BAD: T("rdf_bad_15.gif"),
	PT_RDF_DEL: T("rdf_del_15.gif"),
	PT_RBF_GOOD: T("rbf_bon_15.gif"),
	PT_RBF_BAD: T("rbf_bad_15.gif"),
	PT_RBF_DEL: T("rbf_del_15.gif"),
	PT_RN_CANEX_GOOD: T("rn_canex_bon_15.gif"),
	PT_RN_CANEX_BAD: T("rn_canex_bad_15.gif"),
	PT_RN_CANEX_DEL: T("rn_canex_del_15.gif"),
	PT_RDF_CANEX_GOOD: T("rdf_canex_bon_15.gif"),
	PT_RDF_CANEX_BAD: T("rdf_canex_bad_15.gif"),
	PT_RDF_CANEX_DEL: T("rdf_canex_del_15.gif"),
	PT_RN_CANEX_TRIPLET_GOOD: T("rn_canex_bon_15.gif"),
	PT_RN_CANEX_TRIPLET_BAD: T("rn_canex_bad_15.gif"),
	PT_RN_CANEX_TRIPLET_DEL: T("rn_canex_del_15.gif")
}, E = {
	DATA_GEOD: sn,
	GDP: sn
}, D = {
	enabled: !0,
	distance: 40,
	minDistance: 0,
	animationDuration: 700,
	animateExplosion: !0,
	explosionAnimationDuration: 500,
	pointRadius: 12,
	maxResolution: 80
};
function cn(e) {
	let t = e?.animationDuration ?? D.animationDuration, n = e?.explosionAnimationDuration ?? D.explosionAnimationDuration;
	return {
		enabled: e?.enabled ?? D.enabled,
		distance: e?.distance ?? D.distance,
		minDistance: e?.minDistance ?? D.minDistance,
		animationDuration: t,
		animateExplosion: e?.animateExplosion ?? D.animateExplosion,
		explosionAnimationDuration: n,
		pointRadius: e?.pointRadius ?? D.pointRadius,
		maxResolution: e?.maxResolution ?? D.maxResolution
	};
}
// src/cache/lruMemoryCache.ts
var ln = class {
	maxEntries;
	onEvict;
	store = /* @__PURE__ */ new Map();
	constructor(e = 256, t) {
		this.maxEntries = e, this.onEvict = t;
	}
	get(e) {
		let t = this.store.get(e);
		if (t !== void 0) return this.store.delete(e), this.store.set(e, t), t;
	}
	has(e) {
		return this.store.has(e);
	}
	set(e, t) {
		if (this.store.has(e)) this.store.delete(e);
		else if (this.store.size >= this.maxEntries) {
			let e = this.store.keys().next().value;
			if (e !== void 0) {
				let t = this.store.get(e);
				this.store.delete(e), t !== void 0 && this.onEvict?.(t, e);
			}
		}
		this.store.set(e, t);
	}
	delete(e) {
		this.store.delete(e);
	}
	forEach(e) {
		for (let [t, n] of this.store.entries()) e(n, t);
	}
	get entryCount() {
		return this.store.size;
	}
	clear() {
		this.store.clear();
	}
};
// src/cache/geodesyImageCache.ts
function O(e) {
	return e.trim();
}
function un(e) {
	URL.revokeObjectURL(e.objectUrl);
}
var k = new ln(64, (e) => {
	un(e);
}), A = /* @__PURE__ */ new Map();
function j(e) {
	let t = O(e);
	return k.get(t)?.objectUrl ?? t;
}
function dn(e) {
	return R(e).filter(([e, t]) => I(e, t)).map(([, e]) => O(e));
}
function fn(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of dn(n.feature.getProperties())) t.add(e);
	return Array.from(t);
}
async function pn(e) {
	let t = O(e), n = k.get(t);
	if (n) return n.objectUrl;
	let r = await fetch(t);
	if (!r.ok) return t;
	let i = await r.blob(), a = URL.createObjectURL(i);
	return k.set(t, {
		objectUrl: a,
		sizeBytes: i.size
	}), a;
}
async function mn(e) {
	let t = O(e), n = k.get(t);
	if (n) return n.objectUrl;
	let r = A.get(t);
	if (r) return r;
	let i = pn(t).finally(() => {
		A.delete(t);
	});
	return A.set(t, i), i;
}
async function M(e) {
	await Promise.all(e.map((e) => mn(e)));
}
async function hn(e) {
	await M(fn(e));
}
async function gn(e) {
	let t = new DOMParser().parseFromString(e, "text/html"), n = t.querySelectorAll("img[src]");
	return n.length === 0 ? e : (await M(Array.from(n).map((e) => e.getAttribute("src")).filter((e) => !!e?.trim())), n.forEach((e) => {
		let t = e.getAttribute("src");
		t && e.setAttribute("src", j(t));
	}), t.querySelector("table.featureInfo")?.outerHTML ?? t.body.innerHTML);
}
function _n() {
	k.forEach((e) => {
		un(e);
	}), k.clear(), A.clear();
}
function er() {
	let e = 0;
	return k.forEach((t) => {
		e += t.sizeBytes;
	}), {
		entryCount: k.entryCount,
		sizeBytes: e
	};
}
// src/constants/geodesyAttributeLabels.ts
var N = {
	id: "Identifiant",
	domaine: "Domaine",
	picto: "Pictogramme",
	nom: "Nom",
	no: "Numéro",
	type: "Type de repère",
	type_info: "Complément de type",
	remarque: "Remarque",
	diffusion: "Diffusion",
	maj_date: "Date de mise à jour",
	commune: "Commune",
	cadence: "Cadence",
	reseaux: "Réseaux",
	hauteur: "Hauteur (m)",
	info: "Info",
	dispo: "Disponibilité",
	insee: "Code INSEE",
	entite: "Entité administrative",
	entite_no: "N° entité",
	entite_nature: "Nature entité",
	localisation: "Localisation",
	carte: "Carte",
	carte_no: "N° carte",
	voie_suivie: "Voie suivie",
	voie_de: "Voie — de",
	voie_vers: "Voie — vers",
	voie_cote: "Voie — côté",
	voie_pk: "Voie — PK",
	etat: "État",
	action: "Action",
	action_date: "Date action",
	vis_date: "Date visite",
	obs_date: "Date observation",
	obs_org: "Organisme observation",
	expl_gps: "Exploitation GPS",
	cg1_coord1: "Longitude (décimale)",
	cg1_coord2: "Latitude (décimale)",
	cg1_coord3: "Hauteur ellipsoïdale (m)",
	cg1_coord1_dms: "Longitude (DMS)",
	cg1_coord2_dms: "Latitude (DMS)",
	cg1_srt: "Système de référence géographique",
	cg1_prec: "Précision planimétrique",
	cg1_date: "Date coordonnées géographiques",
	cp1_coord1: "X",
	cp1_coord2: "Y",
	cp1_coord3: "Altitude (m)",
	cp1_srt: "Système de projection",
	cp1_prec: "Précision planimétrique (projection)",
	cp1_srv: "Système altimétrique",
	cp1_precv: "Précision altimétrique",
	cp1_altitude_type: "Type d’altitude",
	cp1_date: "Date coordonnées projetées",
	cg2_coord1: "Longitude 2 (décimale)",
	cg2_coord2: "Latitude 2 (décimale)",
	cg2_coord3: "Hauteur ellipsoïdale 2 (m)",
	cg2_coord1_dms: "Longitude 2 (DMS)",
	cg2_coord2_dms: "Latitude 2 (DMS)",
	cg2_srt: "Système de référence géographique 2",
	cg2_prec: "Précision planimétrique 2",
	cg2_date: "Date coordonnées géographiques 2",
	cp2_coord1: "X",
	cp2_coord2: "Y",
	cp2_coord3: "Altitude 2",
	cp2_srt: "Système de projection 2",
	cp2_prec: "Précision planimétrique 2",
	cp2_srv: "Système altimétrique 2",
	cp2_precv: "Précision altimétrique 2",
	cp2_altitude_type: "Type d’altitude 2",
	cp2_date: "Date coordonnées projetées 2",
	g: "Valeur de g",
	gravi_no: "N° gravimétrique",
	gravi_srg: "Réseau gravimétrique",
	gravi_traitprecision: "Précision traitement gravimétrique",
	gravi_calcul_date: "Date calcul gravimétrique",
	gravi_abs_date: "Date mesure absolue",
	gravi_rel_date: "Date mesure relative",
	gravi_gradient: "Gradient gravimétrique",
	gravi_gradient_ecart_type: "Écart-type gradient",
	gravi_grad_date: "Date gradient",
	freres_info: "Repères frères",
	groupe_info: "Groupe",
	voisin: "Repère voisin",
	voisin_distance: "Distance voisin",
	voisin_domaine: "Domaine voisin",
	jumeau: "Repère jumeau",
	jumeau_no: "N° jumeau",
	jumeau_info: "Info jumeau",
	jumeau_dom: "Domaine jumeau",
	autre_canevas_info: "Autre canevas",
	support: "Support",
	support_part: "Partie de support",
	rep_hori: "Repère horizontal",
	rep_vert: "Repère vertical",
	proprio: "Propriétaire",
	proprio_artic: "Propriétaire (article)",
	proprio_sigle: "Sigle propriétaire",
	proprio_adr: "Adresse propriétaire",
	url_pdf: "Fiche PDF",
	img1: "Photo 1 ( fichier )",
	img1_date: "Date photo 1",
	img1_azim: "Azimut photo 1",
	img1_url: "Photo 1",
	img2: "Photo 2 ( fichier )",
	img2_date: "Date photo 2",
	img2_azim: "Azimut photo 2",
	img2_url: "Photo 2",
	groupe_img1: "Photo groupe 1 ( fichier )",
	groupe_img1_date: "Date photo groupe 1",
	groupe_img1_azim: "Azimut photo groupe 1",
	groupe_img1_url: "Photo groupe 1",
	groupe_img2: "Photo groupe 2 ( fichier )",
	groupe_img2_date: "Date photo groupe 2",
	groupe_img2_azim: "Azimut photo groupe 2",
	groupe_img2_url: "Photo groupe 2",
	groupe_croquis1: "Croquis groupe 1 ( fichier )",
	groupe_croquis1_date: "Date croquis groupe 1",
	groupe_croquis1_azim: "Azimut croquis groupe 1",
	groupe_croquis1_url: "Croquis groupe 1",
	groupe_croquis2: "Croquis groupe 2 ( fichier )",
	groupe_croquis2_date: "Date croquis groupe 2",
	groupe_croquis2_azim: "Azimut croquis groupe 2",
	groupe_croquis2_url: "Croquis groupe 2",
	groupe_type: "Type de réseau",
	groupe_typecode: "Code réseau",
	groupe_typeinfo: "Info type réseau",
	groupe_lieudit: "Lieu-dit du groupe"
}, tr = Object.keys(N);
function nr(e) {
	return N[e.toLowerCase()] || e.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
}
// src/interaction/geodesyFeatureAttributes.ts
var rr = [
	"geometry",
	"boundedBy",
	"coordinate"
], ir = new Set(rr.map((e) => e.toLowerCase()));
function ar(e) {
	return e.startsWith("_") || ir.has(e.toLowerCase());
}
function or(e) {
	return nr(e);
}
function P(e) {
	return e == null || typeof e == "object" || String(e).trim() === "";
}
function F(e, t) {
	if (P(t)) return !1;
	let n = String(t).trim();
	return function(e) {
		let t = e.toLowerCase();
		return t.includes("url") || t === "lien" || t === "link";
	}(e) || function(e) {
		return /^https?:\/\//i.test(e.trim());
	}(n);
}
function sr(e) {
	return e.toLowerCase() === "picto";
}
function I(e, t) {
	if (!F(e, t)) return !1;
	let n = e.toLowerCase();
	return n === "url_pdf" ? !1 : /^img\d*_url$/.test(n) || /^groupe_img\d*_url$/.test(n) || /^groupe_croquis\d*_url$/.test(n);
}
function L(e) {
	return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function cr(e) {
	let t = L(String(e).trim());
	return `<a href="${t}" target="_blank" rel="noopener noreferrer">${t}</a>`;
}
function lr(e, t = "Image") {
	let n = String(e).trim(), r = j(n), i = L(n), a = L(r), o = L(t);
	return `<div class="geodesy-attribute-image">
  <a class="geodesy-attribute-image__link" href="${i}" target="_blank" rel="noopener noreferrer" title="Ouvrir ${o}">
    <img class="geodesy-attribute-image__thumb" src="${a}" alt="${o}" loading="lazy" />
    <span class="geodesy-attribute-image__caption">Ouvrir</span>
  </a>
</div>`;
}
function R(e, t = B) {
	return Object.keys(e).flatMap((n) => {
		if (fr(n, t)) return [];
		let r = e[n];
		return P(r) ? [] : [[n, String(r).trim()]];
	});
}
// src/catalog/geodesyAttributeCatalog.ts
var ur = [
	"nom",
	"NOM",
	"libelle",
	"LIBELLE",
	"name",
	"NAME",
	"id",
	"ID",
	"code",
	"CODE",
	"_caption"
];
function dr(e) {
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => {
		let n = e.toLowerCase();
		return !t.has(n) && (t.add(n), !0);
	});
}
function z(e = {}) {
	return {
		attributeKeys: dr(e.attributeKeys ?? tr),
		excludedKeys: dr([...rr, ...e.excludedKeys ?? []]),
		titleKeys: dr(e.titleKeys ?? ur),
		labels: {
			...N,
			...e.labels ?? {}
		}
	};
}
var B = z();
function V(e, t = B) {
	let n = e.toLowerCase();
	return t.labels[n] || nr(e);
}
function fr(e, t = B) {
	if (ar(e)) return !0;
	let n = e.toLowerCase();
	return t.excludedKeys.some((e) => e.toLowerCase() === n);
}
function H(e, t = B, n = "Point géodésique") {
	for (let n of t.titleKeys) {
		let t = e[n];
		if (t != null && String(t).trim() !== "") return String(t);
	}
	return n;
}
function U(e, t = B) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) {
		let [e, r] = t;
		r.trim() && n.set(e.toLowerCase(), t);
	}
	return t.attributeKeys.flatMap((e) => {
		let t = n.get(e.toLowerCase());
		return t ? [t] : [];
	});
}
// src/catalog/geodesyCatalog.ts
var pr = "geodesyCatalog";
function mr(e) {
	return Array.from(new Set(e));
}
function hr(e, t) {
	let n = new Map(e.map((e) => [e.id, e]));
	return t.flatMap((e) => {
		let t = n.get(e);
		return t ? [t] : [];
	});
}
function gr(e) {
	if (e.layers?.length) return e.layers;
	let t = x;
	return e.layerIds?.length ? hr(t, mr(e.layerIds)) : t;
}
function _r(e) {
	return Array.from(new Set(e));
}
function ei(e, t) {
	let n = new Map(e.map((e) => [e.id, e]));
	return t.flatMap((e) => {
		let t = n.get(e);
		return t ? [t] : [];
	});
}
function ti(e, t) {
	if (e && t.includes(e)) return e;
	if (t.includes("DATA_GEOD")) return "DATA_GEOD";
	if (t.includes("GDP")) return "GDP";
	let n = t[0];
	if (!n) throw Error("[gdp-tools] wfsDomainLayers require at least one active WFS layer in the catalog.");
	return n;
}
function ni(e) {
	return Array.from(new Set(e));
}
function ri(e, t) {
	let n = new Map(e.map((e) => [e.id, e]));
	return t.flatMap((e) => {
		let t = n.get(e);
		return t ? [t] : [];
	});
}
function ii(e) {
	let t = [];
	if (e.wfsLayers?.length) t = [...e.wfsLayers];
	else if (e.wfsLayerIds?.length) t = ei(ut, _r(e.wfsLayerIds));
	else return [];
	return t.filter((t) => ft(t, e.wfsApiKey));
}
function ai(e = {}) {
	let t = gr(e), n = t.map((e) => e.id), r = e.dataLayerId ?? "TOUT";
	if (!n.includes(r)) throw Error(`[gdp-tools] dataLayerId "${r}" must be included in the catalog layers.`);
	let i = n.filter((e) => e !== r), a = mr(e.networkLayerIds ?? i).filter((e) => n.includes(e)), o = n.filter((e) => e !== r), s = mr(e.uiLayerIds ?? o).filter((e) => n.includes(e)), c = hr(t, s), l = e.attributes ?? z({
		attributeKeys: e.attributeKeys,
		excludedKeys: e.excludedKeys,
		titleKeys: e.titleKeys,
		labels: e.labels
	}), u = ii(e), d = u.map((e) => e.id), f = _r(e.wfsUiLayerIds ?? d).filter((e) => d.includes(e)), ee = ei(u, f), p = e.wfsDomainLayers ?? [], m = p.map((e) => e.id), te = e.wfsAttributeFilters ?? [], h = p.length > 0 ? ti(e.wfsDomainSourceLayerId, d) : void 0, g = p.length > 0 ? [...m] : [...f], _ = e.annexLayers?.length ? e.annexLayers : e.annexLayerIds?.length ? ri(at, ni(e.annexLayerIds)) : [], v = _.map((e) => e.id), y = ni(e.annexUiLayerIds ?? v).filter((e) => v.includes(e)), ne = ri(_, y);
	return {
		layers: t,
		layerIds: n,
		uiLayers: c,
		uiLayerIds: s,
		dataLayerId: r,
		networkLayerIds: a,
		wmsUrl: e.wmsUrl ?? "https://data.geopf.fr/wms-v/ows",
		wmsGpOlExt: e.wmsGpOlExt ?? "1.0.0-beta.11",
		attributes: l,
		wfsLayers: u,
		wfsLayerIds: d,
		wfsUiLayers: ee,
		wfsUiLayerIds: g,
		wfsDomainLayers: p,
		wfsDomainLayerIds: m,
		wfsDomainSourceLayerId: h,
		wfsAttributeFilters: te,
		wfsUrl: e.wfsUrl ?? "https://data.geopf.fr/private/wfs",
		wfsApiKey: e.wfsApiKey,
		wfsDataProjection: e.wfsDataProjection ?? "EPSG:4326",
		wfsBboxPaddingRatio: e.wfsBboxPaddingRatio ?? .05,
		wfsUseCacheBuster: e.wfsUseCacheBuster ?? !0,
		wfsPictoUrlMaps: {
			...E,
			...e.wfsPictoUrlMaps ?? {}
		},
		wfsCluster: cn(e.wfsCluster),
		annexLayers: _,
		annexLayerIds: v,
		annexUiLayers: ne,
		annexUiLayerIds: y
	};
}
var W = ai();
function oi(e, t) {
	return e.layers.find((e) => e.id === t);
}
function si(e, t) {
	let n = e.layerIds.indexOf(t);
	return n >= 0 ? n : e.layerIds.length;
}
function ci(e) {
	if (e.wfsDomainLayerIds.length > 0) {
		let t = e.wfsDomainSourceLayerId ? [e.wfsDomainSourceLayerId] : [];
		return [
			...e.layerIds,
			...t,
			...e.wfsDomainLayerIds,
			...e.annexLayerIds
		];
	}
	return [
		...e.layerIds,
		...e.wfsLayerIds,
		...e.annexLayerIds
	];
}
// src/constants/wfsDomainLayers.ts
var li = "domaine", ui = "geodesyWfsDomainSourceLayerId", G = "geodesyWfsDataLayer", di = [{
	id: "DOMAIN_GEODESIE",
	title: "Géodésie",
	shortLabel: "Géod",
	domaines: [
		"rsgf",
		"rsgo",
		"rsge"
	]
}, {
	id: "DOMAIN_NIVELLEMENT",
	title: "Nivellement",
	shortLabel: "Niv",
	domaines: [
		"nivf",
		"nivo",
		"nive"
	]
}];
function fi(e) {
	if (e != null) return String(e).trim().toLowerCase() || void 0;
}
function pi(e) {
	return fi(e.get("domaine") ?? e.get("DOMAINE"));
}
function K(e, t) {
	if (!t.length) return !0;
	let n = new Set(t.map((e) => e.toLowerCase())), r = e.get("features");
	if (r?.length) return r.some((e) => {
		let t = pi(e);
		return t !== void 0 && n.has(t);
	});
	let i = pi(e);
	return i !== void 0 && n.has(i);
}
// src/constants/geodesyNetworkFilterCategories.ts
var mi = [
	"RBF",
	"RDF",
	"TRIPLET",
	"NON_TRIPLET"
], hi = ["PT_RN_TRIPLET", "PT_RN_CANEX_TRIPLET"];
function gi(e, t) {
	if (t in e) return e[t];
	let n = t.toLowerCase(), r = Object.keys(e).find((e) => e.toLowerCase() === n);
	return r ? e[r] : void 0;
}
function _i(e) {
	return w(gi(e, "picto") ?? gi(e, "PICTO"));
}
function ea(e) {
	return hi.some((t) => e.startsWith(t));
}
function ta(e) {
	let t = _i(e);
	return t !== void 0 && ea(t);
}
function na(e) {
	let t = _i(e);
	if (!t) return [];
	let n = [];
	return t.startsWith("PT_RBF") && n.push("RBF"), t.startsWith("PT_RDF") && n.push("RDF"), ea(t) ? n.push("TRIPLET") : t.startsWith("PT_RN") && n.push("NON_TRIPLET"), n;
}
// src/wfs/geodesyWfsFeatureId.ts
var ra = [
	"id",
	"ID",
	"no",
	"NO"
];
function ia(e) {
	for (let t of ra) {
		let n = e[t];
		if (n == null) continue;
		let r = String(n).trim();
		if (r) return r;
	}
}
function aa(e, t) {
	return `${e}:${t}`;
}
function oa(e, t) {
	let n = e.getGeometry();
	if (!(n instanceof o)) return;
	let [r, i] = n.getCoordinates();
	return aa(t, `${r.toFixed(3)}:${i.toFixed(3)}`);
}
function sa(e, t) {
	let n = `${t}:`, r = e.getId();
	if (r !== void 0 && String(r).startsWith(n)) return;
	let i = ia(e.getProperties()) ?? (r === void 0 ? void 0 : String(r).trim()) ?? oa(e, t);
	i && e.setId(i.startsWith(n) ? i : aa(t, i));
}
// src/constants/wfsAttributeFilters.ts
var ca = "geodesyWfsAttributeFilterValues";
function la(e = {}) {
	return { values: { ...e } };
}
var ua = [
	{
		id: "HAS_PHOTO",
		type: "boolean",
		title: "Photo",
		property: "img1_url",
		trueLabel: "Oui",
		falseLabel: "Non"
	},
	{
		id: "DATE_PHOTO",
		type: "date",
		title: "Date Photo",
		property: "img1_date",
		operator: "before"
	},
	{
		id: "VIS_DATE_BEFORE",
		type: "date",
		title: "Date de visite avant",
		property: "vis_date",
		operator: "before"
	},
	{
		id: "PROPRIO",
		type: "choice",
		title: "Propriétaire",
		property: "proprio_sigle",
		options: [{
			value: "IGN",
			label: "IGN"
		}, {
			value: "__other__",
			label: "Autre",
			matchOthers: !0
		}]
	},
	{
		id: "GPS",
		type: "choice",
		title: "Exploitation GPS",
		property: "expl_gps",
		options: [
			{
				value: "EXPLOITABLE DIRECTEMENT PAR GNSS",
				label: "DIRECTEMENT"
			},
			{
				value: "EXPLOITABLE PAR GNSS DEPUIS UNE STATION EXCENTREE",
				label: "STATION EXCENTREE",
				matchOthers: !0
			},
			{
				value: "INEXPLOITABLE PAR GNSS",
				label: "NON EXPLOITABLE"
			},
			{
				value: "__other__",
				label: "Autre",
				matchOthers: !0
			}
		]
	},
	{
		id: "LOCALISATION_CONTAINS",
		type: "text",
		title: "Localisation contient",
		property: "localisation",
		operator: "contains",
		placeholder: "ex. Borne frontiere"
	},
	{
		id: "G",
		type: "boolean",
		title: "G",
		property: "g",
		trueLabel: "Oui",
		falseLabel: "Non"
	}
];
function da(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) r.wfsLayerId && (t && r.wfsLayerId === t || n.add(r.wfsLayerId));
	return [...n];
}
function fa(e, t, n = {}) {
	let { domainSourceLayerId: r, auxiliaryPropertiesByLayerId: i } = n;
	if (t.wfsLayerId && r && t.wfsLayerId !== r) {
		let n = ia(e.getProperties());
		if (!n) return;
		let r = i?.get(t.wfsLayerId)?.get(n);
		return r ? function(e, t) {
			return e[t] ?? e[t.toUpperCase()];
		}(r, t.property) : void 0;
	}
	return function(e, t) {
		return e.get(t) ?? e.get(t.toUpperCase());
	}(e, t.property);
}
function pa(e) {
	return e == null ? "" : String(e).trim();
}
function ma(e) {
	let t = pa(e);
	if (!t) return null;
	let n = Date.parse(t);
	if (!Number.isNaN(n)) return n;
	let r = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
	if (r) {
		let [, e, t, n] = r, i = Date.parse(`${n}-${t.padStart(2, "0")}-${e.padStart(2, "0")}`);
		return Number.isNaN(i) ? null : i;
	}
	return null;
}
function ha(e, t, n, r) {
	let i = !P(fa(e, t, r));
	return n ? i : !i;
}
function ga(e, t, n, r) {
	let i = ma(fa(e, t, r)), a = ma(n);
	return i === null || a === null ? !1 : t.operator === "before" ? i < a : i > a;
}
function _a(e, t, n, r) {
	let i = pa(fa(e, t, r)).toLowerCase(), a = n.trim().toLowerCase();
	if (!a) return !0;
	switch (t.operator ?? "equals") {
		case "contains": return i.includes(a);
		case "notEquals": return i !== a;
		default: return i === a;
	}
}
function eo(e, t, n, r) {
	let i = pa(fa(e, t, r)).toLowerCase(), a = t.options.find((e) => e.value === n);
	return a ? a.matchOthers ? !t.options.filter((e) => !e.matchOthers).map((e) => e.value.toLowerCase()).includes(i) : i === a.value.toLowerCase() : !0;
}
function to(e) {
	return new Set(e.split(",").map((e) => e.trim()).filter(Boolean));
}
function no(e, t) {
	return t == null ? new Set(e.options.map((e) => e.value)) : typeof t == "string" && t.trim() === "" ? /* @__PURE__ */ new Set() : typeof t == "string" ? to(t) : new Set(e.options.map((e) => e.value));
}
function ro(e, t, n, r) {
	let i = to(n);
	return i.size === 0 ? !1 : i.size >= t.options.length || na(e.getProperties()).some((e) => i.has(e));
}
function io(e, t) {
	return t == null ? !1 : e.type === "multiChoice" ? typeof t == "string" && to(t).size < e.options.length : typeof t == "boolean" || t.trim() !== "";
}
function ao(e, t, n, r) {
	switch (t.type) {
		case "boolean": return ha(e, t, n, r);
		case "date": return ga(e, t, String(n), r);
		case "text": return _a(e, t, String(n), r);
		case "choice": return eo(e, t, String(n), r);
		case "multiChoice": return ro(e, t, String(n), r);
		default: return !0;
	}
}
function oo(e, t, n, r) {
	for (let i of t) {
		let t = n[i.id];
		if (io(i, t) && !ao(e, i, t, r)) return !1;
	}
	return !0;
}
function so(e, t, n, r = {}) {
	if (!t.length || !t.some((e) => io(e, n[e.id]))) return !0;
	let i = e.get("features");
	return i?.length ? i.some((e) => oo(e, t, n, r)) : oo(e, t, n, r);
}
function co(e, t) {
	return e.reduce((e, n) => {
		let r = t[n.id];
		return n.type === "multiChoice" ? e + function(e, t) {
			return !io(e, t) || typeof t != "string" ? 0 : to(t).size;
		}(n, r) : e + +!!io(n, r);
	}, 0);
}
function lo(e = []) {
	return Object.fromEntries(e.map((e) => [e.id, null]));
}
// src/catalog/getGeodesyCatalogFromMap.ts
function q(e) {
	let t = e.getLayers().getArray().find((e) => e instanceof s && e.get("name") === "geodesyGroup");
	return t instanceof s ? t.get("geodesyCatalog") ?? W : W;
}
// src/interaction/geodesySelectCluster.ts
function uo(e, t, n) {
	let r = e(t, n);
	return r ? Array.isArray(r) ? r : typeof r == "function" ? [] : [r] : [];
}
var fo = class extends d {
	explosionDurationMs;
	constructor(e = {}) {
		let t = e.explosionAnimationDuration ?? e.animationDuration ?? 500;
		super({
			...e,
			animationDuration: t
		}), this.explosionDurationMs = t;
	}
	animateCluster_(n, r) {
		let i = this;
		if (i.listenerKey_ && u(i.listenerKey_), !r.length) return;
		let s = i.overlayLayer_.getStyle(), d = typeof s == "function" ? s : () => s, p = Math.max(0, this.explosionDurationMs), m = this.getMap();
		if (!m) return;
		if (p === 0) {
			i.overlayLayer_.getSource()?.addFeatures(r), i.overlayLayer_.changed();
			return;
		}
		let te = m.getView().getResolution() ?? 1, h = null;
		i.listenerKey_ = l(i.overlayLayer_, "postrender", (t) => {
			h === null && (h = t.frameState.time);
			let a = t.vectorContext ?? f(t), s = c((t.frameState.time - h) / p);
			for (let i of r) {
				if (!i.get("features")) continue;
				let r = i.getGeometry();
				if (!(r instanceof o)) continue;
				let c = r.getCoordinates(), l = new e(new o([n[0] + s * (c[0] - n[0]), n[1] + s * (c[1] - n[1])])), u = uo(d, i, te);
				for (let e of u) a.drawFeature(l, ee(t, e));
			}
			s >= 1 ? (i.listenerKey_ && u(i.listenerKey_), i.overlayLayer_.getSource()?.addFeatures(r), i.overlayLayer_.changed()) : t.frameState.animate = !0;
		});
		let g = new e(new o(m.getView().getCenter() ?? n));
		g.setStyle(new a({ image: new t({ radius: .1 }) })), i.overlayLayer_.getSource()?.addFeature(g);
	}
};
// src/wfs/geodesyWfsLayerUtils.ts
function J(e, t) {
	if (!(e instanceof p) || e.get("geodesyWfsDataLayer") === !0 || !e.getVisible() || e.get("geodesyLayerKind") !== "wfs") return !1;
	let n = e.get(b);
	return n !== void 0 && t.has(n);
}
function po(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = r.getId() === void 0 ? m(r) : String(r.getId());
		t.has(e) || (t.add(e), n.push(r));
	}
	return n;
}
function mo(e) {
	let t = e.get("features");
	return t?.length ? po(t) : [e];
}
function ho(e) {
	let t = e.get("features");
	return t?.length ? po(t).length : 1;
}
function go(e) {
	return ho(e) > 1;
}
function _o(e) {
	return e.get("selectclusterfeature") === !0;
}
// src/interaction/geodesyWfsClusterSelect.ts
var es = /* @__PURE__ */ new WeakMap();
function ts(e) {
	return es.get(e) ?? null;
}
function ns(e) {
	ts(e)?.clear();
}
function rs(e, t) {
	if (!t.wfsCluster.enabled) return () => {};
	let n = new Set(t.wfsUiLayerIds), r = new fo({
		layers: (e) => J(e, n),
		featureStyle: rn(t),
		animate: t.wfsCluster.animateExplosion,
		explosionAnimationDuration: t.wfsCluster.explosionAnimationDuration,
		pointRadius: t.wfsCluster.pointRadius,
		autoClose: !0,
		selectCluster: !1
	});
	return e.addInteraction(r), es.set(e, r), () => {
		r.clear(), e.removeInteraction(r), es.delete(e);
	};
}
// src/partner/partnerLogo.ts
var is = "https://data.geopf.fr/annexes/geodesie/gdp/logos";
function as(e) {
	return !e || e.trim() === "" ? null : `${is}/logo_${e.trim()}.jpg`;
}
function os(e) {
	return j(e);
}
async function ss(e) {
	return mn(e);
}
async function cs(e) {
	await Promise.all(e.map((e) => ss(e)));
}
async function ls(e) {
	let t = as(e);
	return t ? ss(t) : null;
}
function us(e) {
	let t = e.proprio_id;
	return typeof t == "string" && t.trim() !== "" ? t.trim() : null;
}
function ds(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		let e = us(n.feature.getProperties());
		e && t.add(e);
	}
	return Array.from(t);
}
async function fs(e) {
	await cs(ds(e).map((e) => as(e)).filter((e) => e !== null));
}
// src/interaction/geodesyPopupTemplate.ts
function ps(e, t = B, n = {}) {
	let r = e.getProperties(), i = H(r, t), a = n.pictoUrlMaps ?? E, o = {};
	return U(R(r, t), t).forEach(([e, n]) => {
		let r = V(e, t);
		o[e] = {
			title: r,
			visible: (t) => !P(t.get(e)),
			...sr(e) ? { format: (e, t) => {
				let n = t.get(b), i = on(e, {
					pictoUrlMaps: a,
					layerId: n
				});
				return i ? lr(i, r) : String(e);
			} } : I(e, n) ? { format: (e) => lr(e, r) } : F(e, n) ? { format: (e) => cr(e) } : {}
		};
	}), {
		title: i,
		attributes: o
	};
}
// src/cache/geodesyFeatureInfoCache.ts
var Y = new ln(128);
function ms() {
	Y.clear();
}
function hs() {
	let e = 0;
	return Y.forEach((t, n) => {
		e += n.length * 2, e += t.length * 2;
	}), {
		entryCount: Y.entryCount,
		sizeBytes: e
	};
}
// src/utils/fetchWithTimeout.ts
var gs = 5e3;
async function _s(e, t = {}) {
	let { timeoutMs: n = gs, signal: r, ...i } = t, a = new AbortController(), o = window.setTimeout(() => a.abort(), n);
	r && (r.aborted ? a.abort() : r.addEventListener("abort", () => a.abort(), { once: !0 }));
	try {
		return await fetch(e, {
			...i,
			signal: a.signal
		});
	} finally {
		window.clearTimeout(o);
	}
}
// src/wms/mergeGeodesyFeatureHits.ts
function ec(e) {
	return e != null && typeof e != "object";
}
function tc(e, t) {
	let n = /* @__PURE__ */ new Map();
	return function(e, t) {
		for (let [n, r] of Object.entries(t)) ec(r) && String(r).trim() !== "" && e.set(n.toLowerCase(), {
			key: n,
			value: r
		});
	}(n, t), Object.fromEntries([...n.values()].map(({ key: e, value: t }) => [e, t]));
}
function nc(e, t) {
	if (t in e) return e[t];
	let n = t.toLowerCase(), r = Object.keys(e).find((e) => e.toLowerCase() === n);
	return r ? e[r] : void 0;
}
function rc(e, t = "Point géodésique", n = W) {
	let r = String(nc(e, "groupe_type") ?? "").trim();
	if (!r) return t;
	let i = r.toLowerCase();
	return n.layers.find((e) => e.id !== n.dataLayerId && [
		e.id,
		e.shortLabel,
		e.title
	].map((e) => e.toLowerCase()).some((t) => i.includes(t) || t.includes(i) || i === e.id.toLowerCase()))?.title ?? r;
}
function ic(e, t, n = W) {
	if (t.length === 0) return !1;
	let r = String(nc(e, "groupe_type") ?? "").trim();
	if (!r) return !0;
	let i = r.toLowerCase();
	return t.some((e) => {
		let t = n.layers.find((t) => t.id === e);
		return t ? [
			t.id,
			t.shortLabel,
			t.title
		].map((e) => e.toLowerCase()).some((e) => i.includes(e) || e.includes(i) || i === t.id.toLowerCase()) : !1;
	});
}
function ac(e, t) {
	return e.layerId === t.dataLayerId ? {
		...e,
		layerTitle: rc(e.feature.getProperties(), e.layerTitle, t)
	} : e;
}
function oc(t, n, r) {
	let i = new e(tc(t.feature.getProperties(), n.feature.getProperties())), a = n.feature.getGeometry() ?? t.feature.getGeometry();
	a && i.setGeometry(a.clone());
	let o = t.feature.get("coordinate") ?? n.feature.get("coordinate");
	return o !== void 0 && i.set("coordinate", o), {
		layerTitle: rc(i.getProperties(), t.layerTitle, r),
		layerId: r.dataLayerId,
		feature: i
	};
}
function sc(e, t = W) {
	if (e.length === 0) return e;
	let n = new Set(t.networkLayerIds), r = e.filter((e) => e.layerId === t.dataLayerId).map((e) => ac(e, t));
	if (r.length > 0) return r;
	if (e.length <= 1) return e.map((e) => ac(e, t));
	let i = e.filter((e) => e.layerId !== void 0 && n.has(e.layerId))[0], a = e.find((e) => e.layerId === t.dataLayerId);
	return i && a ? [oc(i, a, t)] : e.map((e) => ac(e, t));
}
// src/wms/queryGeodesyAtCoordinate.ts
var cc = "application/json", lc = "text/html";
function uc(e, t) {
	let n = function(e) {
		let t = e.getLayers().getArray().find((e) => e instanceof s && e.get("name") === "geodesyGroup");
		return t instanceof s ? t : null;
	}(e);
	if (!n) return [];
	let r = t.layerIds ? new Set(t.layerIds) : null;
	return n.getLayers().getArray().flatMap((e) => {
		if (!(e instanceof _)) return [];
		let n = e.get(b);
		return !n || r && !r.has(n) || t.visibleOnly && !e.getVisible() || !t.visibleOnly && e.getVisible() || !e.getSource() ? [] : [{
			layer: e,
			layerTitle: e.get("title") ?? "Géodésie",
			layerId: n
		}];
	});
}
function dc(e, t) {
	try {
		let n = JSON.parse(e);
		return n.features?.length ? new g().readFeatures(n, { featureProjection: t }) : [];
	} catch {
		return [];
	}
}
function fc(t, n) {
	if (!t.includes("table.featureInfo")) return [];
	let r = new DOMParser().parseFromString(t, "text/html").querySelector("table.featureInfo");
	if (!r) return [];
	let i = {}, a = r.querySelector("caption")?.textContent?.trim();
	if (a && (i._caption = a), r.querySelectorAll("tr").forEach((e) => {
		let t = e.querySelector("th"), n = e.querySelector("td"), r = t?.textContent?.trim(), a = n?.textContent?.trim();
		r && a && (i[r] = a);
	}), Object.keys(i).length === 0) return [];
	let o = new e(i);
	return o.set("coordinate", n), [o];
}
async function pc(e, t, n, r, i) {
	let a = e.getParams().LAYERS, o = e.getFeatureInfoUrl(t, n, r, {
		INFO_FORMAT: i,
		QUERY_LAYERS: a,
		FEATURE_COUNT: 10,
		BUFFER: 15,
		STYLES: ""
	});
	if (!o) return null;
	let s = function(e) {
		return Y.get(e);
	}(o);
	if (s !== void 0) return s;
	let c = await _s(o, { timeoutMs: 5e3 });
	if (!c.ok) return null;
	let l = await c.text();
	return l.includes("ServiceExceptionReport") || l.includes("<ServiceException") ? null : (function(e, t) {
		Y.set(e, t);
	}(o, l), l);
}
async function mc(t, n, r, i) {
	let a = t.layer.getSource();
	if (!a) return [];
	let o = dc(await pc(a, n, r, i, cc) ?? "", i);
	if (o.length === 0) {
		let s = await pc(a, n, r, i, lc) ?? "";
		(o = fc(s, n)).length === 0 && s.includes("table.featureInfo") && (o = function(t, n) {
			let r = new DOMParser().parseFromString(t, "text/html").querySelector("table.featureInfo");
			return r ? [new e({
				_caption: r.querySelector("caption")?.textContent?.trim() ?? n,
				_htmlSnippet: r.outerHTML
			})] : [];
		}(s, t.layerTitle));
	}
	return o.map((e) => ({
		layerTitle: t.layerTitle,
		layerId: t.layerId,
		feature: e
	}));
}
async function hc(e, t, n = {}) {
	let r = e.getView(), i = r.getResolution(), a = r.getProjection();
	if (i === void 0 || !a) return [];
	let o = n.dataLayerIds ?? n.enrichmentLayerIds ?? [q(e).dataLayerId], s = n.filterByVisibleNetworkLayers ?? !0, c = function(e) {
		let t = /* @__PURE__ */ new Set();
		return e.filter((e) => !t.has(e.layerId) && (t.add(e.layerId), !0));
	}(uc(e, {
		visibleOnly: !1,
		layerIds: o
	}));
	if (c.length === 0) return [];
	let l = sc((await Promise.all(c.map((e) => mc(e, t, i, a)))).flat(), q(e));
	if (s) {
		let t = q(e), n = function(e) {
			let t = q(e), n = new Set(t.networkLayerIds);
			return uc(e, { visibleOnly: !0 }).map((e) => e.layerId).filter((e) => n.has(e));
		}(e);
		if (n.length === 0) {
			let r = fm(e);
			n = t.layers.filter((e) => e.id !== t.dataLayerId && r[e.id]).map((e) => e.id);
		}
		n.length > 0 && (l = l.filter((e) => ic(e.feature.getProperties(), n, t)));
	}
	return l;
}
// src/annex/geodesyAnnexLayerUtils.ts
function gc(e, t) {
	if (!(e instanceof p) || !e.getVisible() || e.get("geodesyLayerKind") !== "annex") return !1;
	let n = e.get(b);
	return n !== void 0 && t.has(n);
}
function _c(e, t, n = {}) {
	let r = q(e), i = n.hitTolerance ?? 5, a = new Set(n.layerIds ?? r.annexUiLayerIds);
	if (a.size === 0) return [];
	let o = null;
	return e.forEachFeatureAtPixel(t, (e, t) => {
		if (!gc(t, a)) return;
		let n = t.get(b);
		return o = function(e, t, n, r) {
			let i = e.annexLayers.find((e) => e.id === t);
			return {
				layerTitle: r ?? i?.title ?? "Géodésie annexe",
				layerId: t,
				feature: n
			};
		}(r, n, e, t.get("title")), !0;
	}, {
		hitTolerance: i,
		layerFilter: (e) => gc(e, a)
	}), o ? [o] : [];
}
// src/wfs/resolveGeodesyWfsHitFeature.ts
function el(e, t) {
	let n = po(e.get("features") ?? []);
	if (!n.length) return e;
	if (n.length === 1 || !t) return n[0];
	let r = n[0], i = 1e400;
	for (let e of n) {
		let n = e.getGeometry();
		if (!n) continue;
		let a = n.getClosestPoint(t), o = a[0] - t[0], s = a[1] - t[1], c = o * o + s * s;
		c < i && (i = c, r = e);
	}
	return r;
}
function tl(e, t, n) {
	let r = t.get(b);
	if (r && n.has(r)) return r;
	let i = e.wfsDomainSourceLayerId;
	if (!i || e.wfsDomainLayers.length === 0 || r !== void 0 && r !== i) return null;
	for (let r of e.wfsDomainLayers) if (n.has(r.id) && K(t, r.domaines)) return r.id;
	return null;
}
function nl(e, t, n, r) {
	let i = e.wfsDomainLayers.find((e) => e.id === t), a = function(e, t) {
		return e.wfsDomainLayers.find((e) => e.id === t) && e.wfsDomainSourceLayerId ? e.wfsDomainSourceLayerId : t;
	}(e, t), o = e.wfsLayers.find((e) => e.id === a);
	return {
		layerTitle: r ?? i?.title ?? o?.title ?? "Géodésie WFS",
		layerId: t,
		feature: n
	};
}
function rl(e, t, n, r) {
	if (!_o(e)) return null;
	let i = el(e, t), a = tl(n, i, r);
	return a ? nl(n, a, i) : null;
}
function il(e, t, n, r, i, a) {
	let o = ts(e)?.getLayer() ?? null;
	if (o?.getVisible()) {
		let s = null;
		if (e.forEachFeatureAtPixel(t, (e, t) => {
			if (t === o) return (s = rl(e, n, r, i)) !== null;
		}, {
			hitTolerance: a,
			layerFilter: (e) => e === o
		}), s) return s;
	}
	let s = null;
	return e.forEachFeatureAtPixel(t, (e) => (s = rl(e, n, r, i)) !== null, { hitTolerance: a }), s;
}
function al(e, t, n, r = {}) {
	let i = q(e), a = new Set(r.layerIds ?? i.wfsUiLayerIds);
	return a.size === 0 ? null : rl(t, n, i, a);
}
function ol(e, t, n = {}) {
	let r = q(e);
	if (!r.wfsCluster.enabled) return !1;
	let i = n.hitTolerance ?? 5, a = new Set(n.layerIds ?? r.wfsUiLayerIds);
	if (a.size === 0) return !1;
	let o = !1;
	return e.forEachFeatureAtPixel(t, (e, t) => {
		if (J(t, a) && go(e)) return o = !0, !0;
	}, {
		hitTolerance: i,
		layerFilter: (e) => J(e, a)
	}), o;
}
function sl(e, t, n = {}) {
	let r = q(e), i = n.hitTolerance ?? 5, a = new Set(n.layerIds ?? r.wfsUiLayerIds);
	if (a.size === 0) return [];
	let o = e.getCoordinateFromPixel(t), s = il(e, t, o, r, a, i);
	if (s) return [s];
	let c = null;
	return e.forEachFeatureAtPixel(t, (e, t) => {
		if (!J(t, a)) return;
		let n = e;
		if (r.wfsCluster.enabled && go(n)) return;
		let i = t.get(b), s = el(n, o);
		return c = nl(r, i, s, t.get("title")), !0;
	}, {
		hitTolerance: i,
		layerFilter: (e) => J(e, a)
	}), c ? [c] : [];
}
// src/interaction/queryGeodesyAtClick.ts
async function cl(e, t, n, r = {}) {
	let i = r.preferWfs ?? !0;
	if (i) {
		let t = sl(e, n, r.wfs);
		if (t.length > 0) return t;
		let i = _c(e, n, r.annex);
		if (i.length > 0) return i;
	}
	let a = await hc(e, t, r.wms);
	if (a.length > 0 || !i) return a;
	let o = _c(e, n, r.annex);
	return o.length > 0 ? o : sl(e, n, r.wfs);
}
// src/interaction/geodesyPopup.ts
var ll = "default anim geodesy-ec";
function ul(e, t = {}) {
	if (t.disabled) return () => void 0;
	let n = new h({
		popupClass: ll,
		closeBox: !0,
		positioning: "auto",
		template: (t) => {
			let n = q(e);
			return ps(t, n.attributes, { pictoUrlMaps: n.wfsPictoUrlMaps });
		}
	});
	e.addOverlay(n);
	let r = new te({
		popupClass: ll,
		closeBox: !0,
		positioning: "auto"
	});
	e.addOverlay(r);
	let i = 0, a = l(e, "singleclick", (t) => {
		let a = t;
		(async () => {
			let t = ++i;
			n.hide(), r.hide();
			let o = await cl(e, a.coordinate, a.pixel);
			if (t !== i || o.length === 0) return;
			await Promise.all([hn(o), fs(o)]);
			let s = o[0].feature.get("_htmlSnippet");
			if (s) {
				let e = await gn(s);
				r.show(a.coordinate, `<div class="geodesy-popup-html">${e}</div>`);
			} else n.show(a.coordinate, o.map((e) => e.feature));
		})();
	});
	return () => {
		i += 1, u(a), e.removeOverlay(n), e.removeOverlay(r);
	};
}
// src/wfs/geodesyWfsAttributeFilterIndex.ts
function dl(e) {
	let t = /* @__PURE__ */ new Map();
	return e.getFeatures().forEach((e) => {
		let n = ia(e.getProperties());
		n && t.set(n, e.getProperties());
	}), t;
}
function fl(e, t) {
	let n = [], r = "", i = !1;
	for (let a = 0; a < e.length; a += 1) {
		let o = e[a];
		o === "\"" ? i && e[a + 1] === "\"" ? (r += "\"", a += 1) : i = !i : o === t && !i ? (n.push(r.trim()), r = "") : r += o;
	}
	return n.push(r.trim()), n;
}
function pl(e) {
	return e.trim().toLowerCase();
}
function ml(t, n, r, i) {
	let a = {};
	t.forEach((e, t) => {
		let r = n[t]?.trim();
		r && (a[pl(e)] = r);
	});
	let s = t.findIndex((e) => {
		let t = pl(e);
		return t === "longitude,latitude" || t === "lon,lat";
	});
	if (s < 0) return null;
	let c = function(e) {
		let [t, n] = e.split(",").map((e) => e.trim()), r = Number.parseFloat(t?.replace(",", ".") ?? ""), i = Number.parseFloat(n?.replace(",", ".") ?? "");
		return !Number.isFinite(r) || !Number.isFinite(i) ? null : {
			longitude: r,
			latitude: i
		};
	}(n[s] ?? "");
	if (!c) return null;
	a.longitude = String(c.longitude), a.latitude = String(c.latitude);
	let l = ne([c.longitude, c.latitude], r, i), u = new e(a);
	return u.setGeometry(new o(l)), u.setId(a.nom ?? void 0), u;
}
function hl(e, t = {}) {
	let { dataProjection: n = "EPSG:4326", featureProjection: r = "EPSG:3857" } = t, i = e.split(/\r?\n/).map((e) => e.trim()).filter((e) => e.length > 0 && !e.startsWith("#"));
	if (i.length < 2) return [];
	let a = function(e) {
		let t = (e.match(/,/g) ?? []).length;
		return (e.match(/;/g) ?? []).length > t ? ";" : ",";
	}(i[0]), o = fl(i[0], a);
	return i.slice(1).flatMap((e) => {
		let t = fl(e, a), i = ml(o, t, n, r);
		return i ? [i] : [];
	});
}
// src/annex/loadGeodesyAnnexFeatures.ts
var gl = /* @__PURE__ */ new Map(), _l = /* @__PURE__ */ new Map();
function eu(e, t) {
	return function(e, t) {
		return `${e.url}|${e.format}|${t}`;
	}(e, t?.wfsDataProjection ?? "EPSG:4326");
}
function tu(e, t) {
	if (!e) {
		gl.clear(), _l.clear();
		return;
	}
	let n = eu(e, t);
	gl.delete(n), _l.delete(n);
}
function nu(e) {
	let t = eu(e.definition, e.catalog), n = _l.get(t);
	return n === void 0 ? null : new Date(n);
}
async function ru(e) {
	let t = await _s(e, {
		credentials: "omit",
		cache: "no-cache"
	});
	if (!t.ok) throw Error(`[gdp-tools] Annex fetch failed (${t.status}) for ${e}`);
	return t.text();
}
async function iu(e) {
	let { definition: t, catalog: n } = e, r = eu(t, n), i = gl.get(r);
	return i || (i = ru(t.url).then((e) => function(e, t, n) {
		return e.format === "gdp-rgp2" ? hl(t, { dataProjection: n }) : [];
	}(t, e, n?.wfsDataProjection ?? "EPSG:4326")).then((e) => (_l.set(r, Date.now()), e)), gl.set(r, i)), i;
}
// src/annex/geodesyGdpRgp2Dispo.ts
var au = "Non disponible", ou = "Disponible", X = {
	full: "#26a581",
	partial: "#f18345",
	none: "#f72525",
	down: "#6c6661"
}, su = {
	full: "Station opérationnelle",
	partial: "Station opérationnelle, données en attente",
	none: "Données manquantes",
	down: "Station en panne"
};
function cu(e) {
	if (e == null) return "";
	let t = String(e).trim().toLowerCase();
	return !t || t === "null" ? "" : t;
}
function lu(e) {
	let t = cu(e);
	return !t || !/^[01]+$/.test(t) ? ["unavailable"] : t.split("").flatMap((e) => {
		let t = e === "1" ? "available" : e === "0" ? "unavailable" : null;
		return t ? [t] : [];
	});
}
function uu(e) {
	return e === "1" ? ou : e === "0" ? au : e;
}
function du(e) {
	let t = cu(e);
	return t ? /^[01]+$/.test(t) ? t.split("").map(uu).join(", ") : String(e).trim() : au;
}
function fu(e) {
	let t = cu(e);
	return t !== "" && /^[01]+$/.test(t);
}
function pu(e) {
	if (!fu(e)) return "down";
	let t = lu(e), n = t.filter((e) => e === "available").length;
	return n === 0 ? "none" : n === t.length ? "full" : "partial";
}
function mu(e) {
	let t = cu(e);
	return !t || !/^[01]+$/.test(t) ? !1 : t.split("").every((e) => e === "1");
}
function hu(e) {
	let t = `data:image/svg+xml;utf8,${encodeURIComponent(function(e) {
		return `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
<circle cx="14" cy="14" r="6.5" fill="${e}"/>
</svg>`;
	}(e))}`;
	return new a({ image: new r({
		src: t,
		anchor: [.5, .5]
	}) });
}
var gu = {
	full: hu(X.full),
	partial: hu(X.partial),
	none: hu(X.none),
	down: hu(X.down)
};
function _u() {
	return (t) => t instanceof e ? gu[pu(t.get("dispo"))] : gu.down;
}
// src/layers/geodesyAnnexLayer.ts
var ed = 55;
function td(e, t) {
	let n = new v();
	return iu({
		definition: e,
		catalog: t
	}).then((e) => {
		n.addFeatures(e);
	}).catch((t) => {
		console.error(`[gdp-tools] Failed to load annex layer "${e.id}".`, t);
	}), n;
}
function nd(e, t = {}) {
	let { visible: n = !1, catalog: r = W, style: i } = t, a = r.annexLayerIds.indexOf(e.id);
	return new p({
		properties: {
			title: e.title,
			name: `geodesyAnnex-${e.id}`,
			[b]: e.id,
			[C]: "annex"
		},
		visible: n,
		source: td(e, r),
		style: function(e, t) {
			return t === void 0 ? (e.format, _u()) : t;
		}(e, i),
		zIndex: ed + Math.max(a, 0)
	});
}
// src/style/geodesyWfsClusterStyle.ts
var rd = {
	strokeColor: "#ffffff",
	textColor: "#ffffff",
	minRadius: 8,
	maxRadius: 20,
	radiusScale: .75,
	smallClusterColor: "rgb(0, 128, 0)",
	mediumClusterColor: "rgb(255, 128, 0)",
	largeClusterColor: "rgb(192, 0, 0)",
	mediumClusterThreshold: 8,
	largeClusterThreshold: 25
};
function id(e) {
	let t = e.trim().match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
	return t ? [
		Number(t[1]),
		Number(t[2]),
		Number(t[3]),
		t[4] === void 0 ? 1 : Number(t[4])
	] : null;
}
function ad(e, t, n, r) {
	return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(n)}, ${r.toFixed(2)})`;
}
function od(e, t) {
	let n = id(e);
	return n ? [
		n[0],
		n[1],
		n[2]
	] : t;
}
function sd(e, t) {
	return e > t.largeClusterThreshold ? od(t.largeClusterColor, [
		192,
		0,
		0
	]) : e > t.mediumClusterThreshold ? od(t.mediumClusterColor, [
		255,
		128,
		0
	]) : od(t.smallClusterColor, [
		0,
		128,
		0
	]);
}
function cd(e, t) {
	if (t.fillColor) return t.fillColor;
	let [n, r, i] = sd(e, t);
	return ad(n, r, i, 1);
}
var ld = 6, ud = 15;
function dd(e, r) {
	let o = function(e, t) {
		return Math.max(t.minRadius, Math.min(e * t.radiusScale, t.maxRadius));
	}(e, r), s = cd(e, r);
	return new a({
		image: new t({
			radius: o,
			fill: new n({ color: s }),
			stroke: function(e, t) {
				let n = id(e), r = n ? ad(n[0], n[1], n[2], .5) : e, a = 2 * Math.PI * t / ld;
				return new i({
					color: r,
					width: ud,
					lineDash: [
						0,
						a,
						a,
						a,
						a,
						a,
						a
					],
					lineCap: "butt"
				});
			}(s, o)
		}),
		text: new ie({
			text: String(e),
			fill: new n({ color: r.textColor }),
			stroke: new i({
				color: "rgba(0, 0, 0, 0.35)",
				width: 2
			})
		})
	});
}
function fd(e, t = {}) {
	let n = {
		...rd,
		...t
	}, r = /* @__PURE__ */ new Map();
	return (t, i) => {
		let a = t, o = ho(a);
		if (o > 1) {
			let e = r.get(o);
			return e || (e = dd(o, n), r.set(o, e)), e;
		}
		return e(mo(a)[0] ?? a, i);
	};
}
function pd(e, t) {
	return fd(typeof e == "function" ? e : () => e, t);
}
// src/style/geodesyWfsDisplayFilterStyle.ts
function md(t, n = {}) {
	let r = typeof t == "function" ? t : () => t, i = n.cluster ? pd(r) : r, a = n.domaines ?? [], o = n.attributeFilters ?? [], s = n.attributeFilterValues;
	return (t, r) => {
		if (!(t instanceof e)) return i(t, r);
		if (a.length > 0 && !K(t, a)) return [];
		let c = s?.values ?? {};
		return o.length > 0 && !so(t, o, c, {
			domainSourceLayerId: n.domainSourceLayerId,
			auxiliaryPropertiesByLayerId: s?.auxiliaryPropertiesByLayerId
		}) ? [] : i(t, r);
	};
}
// src/layers/geodesyAnimatedClusterLayer.ts
var hd = class extends se {
	getClusterForFeature(e, t) {
		let n = e.getId();
		for (let r of t) {
			let t = r.get("features");
			if (t?.length) {
				for (let i of t) if (i === e || n !== void 0 && i.getId() === n) return r;
			}
		}
		return !1;
	}
};
// src/wfs/buildGeodesyWfsGetFeatureUrl.ts
function gd(e, t, n = {}) {
	let { bboxOrder: r = "latLon", paddingRatio: i = 0, bboxCrs: a } = n, [o, s, c, l] = re(e, t, "EPSG:4326");
	if (i > 0) {
		let e = (c - o) * i, t = (l - s) * i;
		o -= e, c += e, s -= t, l += t;
	}
	let u = (r === "latLon" ? [
		s,
		o,
		l,
		c
	] : [
		o,
		s,
		c,
		l
	]).join(",");
	return a ? `${u},${a}` : u;
}
function _d(e) {
	let { wfsUrl: t, typeName: n, bbox: r, cqlFilter: i, propertyNames: a, apiKey: o, version: s = "2.0.0", outputFormat: c = "application/json", useCacheBuster: l = !0 } = e, u = new URLSearchParams({
		SERVICE: "WFS",
		VERSION: s,
		REQUEST: "GetFeature",
		OUTPUTFORMAT: c
	});
	return r && u.set("bbox", r), i && u.set("CQL_FILTER", i), a?.length && u.set("PROPERTYNAME", a.join(",")), s.startsWith("2.") ? u.set("typeNames", n) : u.set("TYPENAME", n), o && u.set("apikey", o), l && u.set("_t", String(Date.now())), `${t}${t.includes("?") ? "&" : "?"}${u.toString()}`;
}
// src/wfs/parseGeodesyWfsCsv.ts
var ef = new ce(), tf = /* @__PURE__ */ new Set([
	"the_geom",
	"geom",
	"geometry",
	"wkt",
	"shape",
	"geometrie"
]), nf = /* @__PURE__ */ new Set([
	"lon",
	"longitude",
	"x",
	"coord_x",
	"cg1_coord1"
]), rf = /* @__PURE__ */ new Set([
	"lat",
	"latitude",
	"y",
	"coord_y",
	"cg1_coord2"
]);
function af(e, t) {
	let n = [], r = "", i = !1;
	for (let a = 0; a < e.length; a += 1) {
		let o = e[a];
		o === "\"" ? i && e[a + 1] === "\"" ? (r += "\"", a += 1) : i = !i : o === t && !i ? (n.push(r.trim()), r = "") : r += o;
	}
	return n.push(r.trim()), n;
}
function of(e) {
	return e.trim().toLowerCase();
}
function sf(e, t) {
	return e.findIndex((e) => t.has(of(e)));
}
function cf(t, n, r, i) {
	let a = {};
	t.forEach((e, t) => {
		let r = n[t]?.trim();
		r && (a[e] = r);
	});
	let s = t.findIndex((e) => tf.has(of(e)));
	if (s >= 0) {
		let e = n[s]?.trim();
		if (e) try {
			let t = ef.readFeature(e, {
				dataProjection: r,
				featureProjection: i
			});
			return t.setProperties(a), t;
		} catch {
			return null;
		}
	}
	let c = sf(t, nf), l = sf(t, rf);
	if (c >= 0 && l >= 0) {
		let t = Number.parseFloat(n[c]?.replace(",", ".") ?? ""), s = Number.parseFloat(n[l]?.replace(",", ".") ?? "");
		if (Number.isFinite(t) && Number.isFinite(s)) {
			let n = ne([t, s], r, i), c = new e(a);
			return c.setGeometry(new o(n)), c;
		}
	}
	return null;
}
function lf(e, t = {}) {
	let { dataProjection: n = "EPSG:4326", featureProjection: r = "EPSG:3857" } = t, i = e.split(/\r?\n/).map((e) => e.trim()).filter((e) => e.length > 0);
	if (i.length < 2) return [];
	let a = function(e) {
		let t = (e.match(/,/g) ?? []).length;
		return (e.match(/;/g) ?? []).length > t ? ";" : ",";
	}(i[0]), o = af(i[0], a);
	return i.slice(1).flatMap((e) => {
		let t = af(e, a), i = cf(o, t, n, r);
		return i ? [i] : [];
	});
}
// src/wfs/parseGeodesyWfsGeoJson.ts
var uf = new g();
function df(e, t = {}) {
	let { dataProjection: n = "EPSG:4326", featureProjection: r = "EPSG:3857" } = t;
	try {
		let t = JSON.parse(e);
		return t.features?.length ? uf.readFeatures(t, {
			dataProjection: n,
			featureProjection: r
		}) : [];
	} catch {
		return [];
	}
}
// src/wfs/loadGeodesyWfsFeatures.ts
var ff = 15e3;
async function pf(e) {
	let { catalog: t, definition: n, extent: r, projection: i, timeoutMs: a = ff } = e;
	if (!ft(n, t.wfsApiKey)) return [];
	let o = gd(r, i, {
		bboxOrder: n.bboxOrder,
		paddingRatio: t.wfsBboxPaddingRatio,
		bboxCrs: n.bboxCrs
	}), s = _d({
		wfsUrl: pt(n, t.wfsUrl),
		typeName: n.typeName,
		apiKey: n.requiresApiKey ? t.wfsApiKey : void 0,
		bbox: o,
		version: n.version,
		outputFormat: n.outputFormat,
		useCacheBuster: t.wfsUseCacheBuster
	}), c = await fetch(s, {
		signal: AbortSignal.timeout(a),
		credentials: "omit",
		mode: "cors"
	});
	if (!c.ok) throw Error(`[gdp-tools] WFS GetFeature failed (${c.status})`);
	let l = await c.text();
	return !l.trim() || function(e) {
		let t = e.trim().toLowerCase();
		return t.includes("serviceexception") || t.includes("exceptionreport") || t.startsWith("<?xml");
	}(l) ? [] : function(e, t, n, r) {
		return t.responseFormat === "geojson" ? df(e, {
			dataProjection: n.wfsDataProjection,
			featureProjection: r.getCode()
		}) : lf(e, {
			dataProjection: n.wfsDataProjection,
			featureProjection: r.getCode()
		});
	}(l, n, t, i).map((e) => (e.set(b, n.id), sa(e, n.id), e));
}
// src/wfs/geodesyWfsClusterGeometry.ts
function mf(e) {
	let { catalog: t, domaines: n, attributeFilterValues: r, domainSourceLayerId: i } = e, a = t.wfsAttributeFilters, s = {
		domainSourceLayerId: i,
		auxiliaryPropertiesByLayerId: r?.auxiliaryPropertiesByLayerId
	};
	return (e) => {
		let t = e.getGeometry();
		if (!(t instanceof o) || n?.length && !K(e, n)) return null;
		let i = r?.values ?? {};
		return a.length > 0 && !so(e, a, i, s) ? null : t;
	};
}
// src/layers/geodesyWfsLayer.ts
var hf = 50;
function gf(e) {
	return e.wfsCluster.maxResolution;
}
function _f(e, t) {
	return new v({
		strategy: ae,
		loader: async (n, r, i) => pf({
			catalog: t,
			definition: e,
			extent: n,
			projection: i
		})
	});
}
function ep(e, t, n) {
	return new oe({
		distance: t.wfsCluster.distance,
		minDistance: t.wfsCluster.minDistance,
		source: e,
		...n ? { geometryFunction: mf(n) } : {}
	});
}
function tp(e) {
	let { catalog: t, visible: n, source: r, style: i, zIndex: a, properties: o } = e, s = {
		properties: o,
		visible: n,
		source: r,
		style: i,
		zIndex: a,
		maxResolution: gf(t),
		...t.wfsCluster.enabled ? {
			updateWhileAnimating: !0,
			updateWhileInteracting: !0
		} : {}
	};
	return t.wfsCluster.enabled ? new hd({
		...s,
		animationDuration: t.wfsCluster.animationDuration
	}) : new p(s);
}
function np(e, t = {}) {
	let n = t.catalog ?? W, r = n.wfsLayerIds.indexOf(e.id);
	return new p({
		properties: {
			title: e.title,
			name: `geodesyWfs-${e.id}`,
			[b]: e.id,
			[C]: "wfs"
		},
		visible: t.visible ?? !1,
		source: _f(e, n),
		style: () => [],
		maxResolution: gf(n),
		zIndex: hf + Math.max(r, 0)
	});
}
function rp(e, t) {
	let { catalog: n, visible: r, layerStyle: i, layerIndex: a, clusterGeometryFilter: o } = t;
	return tp({
		catalog: n,
		visible: r,
		source: function(e, t, n) {
			let r = _f(e, t);
			return t.wfsCluster.enabled ? ep(r, t, n) : r;
		}(e, n, o),
		style: i,
		zIndex: hf + Math.max(a, 0),
		properties: {
			title: e.title,
			name: `geodesyWfs-${e.id}`,
			[b]: e.id,
			[C]: "wfs"
		}
	});
}
function ip(e, t = {}) {
	let { visible: n = !1, catalog: r = W, style: i, clusterGeometryFilter: a } = t, o = en(r.wfsPictoUrlMaps[e.id], i);
	return rp(e, {
		catalog: r,
		visible: n,
		layerStyle: r.wfsCluster.enabled ? pd(o) : o,
		layerIndex: r.wfsLayerIds.indexOf(e.id),
		clusterGeometryFilter: a
	});
}
// src/layers/geodesyWfsDomainLayer.ts
var ap = 1;
function op(e, t) {
	let { catalog: n, sourceLayerId: r, source: i, pointStyle: a, baseZIndex: o, attributeFilterValues: s, visible: c = !1 } = t;
	return tp({
		catalog: n,
		visible: c,
		source: i,
		zIndex: o + ap,
		properties: {
			title: e.title,
			name: `geodesyWfsDomain-${e.id}`,
			[b]: e.id,
			[C]: "wfs",
			[ui]: r
		},
		style: md(a, {
			domaines: e.domaines,
			attributeFilters: n.wfsAttributeFilters,
			attributeFilterValues: s,
			domainSourceLayerId: r,
			cluster: n.wfsCluster.enabled
		})
	});
}
var Z = 0, sp = /* @__PURE__ */ new Set();
function cp() {
	return {
		pendingCount: Z,
		isLoading: Z > 0
	};
}
function lp() {
	let e = cp();
	sp.forEach((t) => t(e));
}
function up(e) {
	return cp();
}
function dp(e, t) {
	return sp.add(t), t(cp()), () => {
		sp.delete(t);
	};
}
function fp(e) {
	let t = Q(e);
	if (!t) return [];
	let n = /* @__PURE__ */ new Set(), r = (e) => {
		if (e instanceof s) {
			e.getLayers().forEach(r);
			return;
		}
		if (!(e instanceof _) || !e.get("geodesyLayerId")) return;
		let t = e.getSource();
		t instanceof le && n.add(t);
	};
	return t.getLayers().forEach(r), [...n];
}
function pp(e) {
	let t = 0, n = [];
	return {
		acquire: () => t < e ? (t += 1, Promise.resolve()) : new Promise((e) => {
			n.push(() => {
				t += 1, e();
			});
		}),
		release: () => {
			t = Math.max(t - 1, 0);
			let e = n.shift();
			e && e();
		}
	};
}
var mp = pp(2);
function hp(e) {
	return e.startsWith("image/");
}
var gp = function(e = {}) {
	let t = e.timeoutMs ?? 6e3, n = e.maxConcurrent ? pp(e.maxConcurrent) : mp;
	return (e, r) => {
		n.acquire().then(async () => {
			Z += 1, lp();
			let i = !1, a = () => {
				i || (i = !0, Z = Math.max(0, Z - 1), lp(), n.release());
			}, o = new AbortController(), s = window.setTimeout(() => o.abort(), t);
			try {
				let t = await fetch(r, {
					signal: o.signal,
					mode: "cors",
					credentials: "omit"
				});
				if (!t.ok || !hp(t.headers.get("content-type") ?? "")) {
					e.setState(ue.ERROR), a();
					return;
				}
				let n = await t.blob(), i = URL.createObjectURL(n), s = e.getImage();
				s.onload = () => {
					URL.revokeObjectURL(i), a();
				}, s.onerror = () => {
					URL.revokeObjectURL(i), e.setState(ue.ERROR), a();
				}, s.src = i;
			} catch {
				e.setState(ue.ERROR), a();
			} finally {
				window.clearTimeout(s);
			}
		});
	};
}(), _p = 20;
function em(e, t = {}) {
	let { visible: n = !1, zIndexOffset: r = 0, catalog: i = W } = t, a = si(i, e.id);
	return new _({
		properties: {
			title: e.title,
			name: `geodesyWms-${e.id}`,
			[b]: e.id
		},
		visible: n,
		preload: 0,
		useInterimTilesOnError: !1,
		source: new le({
			url: i.wmsUrl,
			params: {
				LAYERS: e.wmsLayer,
				STYLES: e.style,
				FORMAT: "image/png",
				TRANSPARENT: !0,
				VERSION: "1.3.0",
				"gp-ol-ext": i.wmsGpOlExt
			},
			crossOrigin: "anonymous",
			tileLoadFunction: gp
		}),
		zIndex: _p + a + r
	});
}
// src/layers/geodesyLayerGroup.ts
var tm = 50;
function nm(e) {
	return e.getSource() || null;
}
function rm(e, t, n) {
	e.auxiliaryPropertiesByLayerId = function(e) {
		let t = /* @__PURE__ */ new Map();
		return e.forEach(({ layerId: e, source: n }) => {
			t.set(e, dl(n));
		}), t;
	}(t.flatMap(({ layerId: e, layer: t }) => {
		let n = nm(t);
		return n ? [{
			layerId: e,
			source: n
		}] : [];
	})), n.forEach((e) => e.changed());
}
function im(e, t, n, r) {
	let i = da(e.wfsAttributeFilters, t);
	if (!i.length) return [];
	let a = i.flatMap((t) => {
		let n = e.wfsLayers.find((e) => e.id === t);
		if (!n) return [];
		let r = np(n, {
			catalog: e,
			visible: !1
		});
		r.set(G, !0);
		let i = nm(r);
		return i ? [{
			layerId: t,
			layer: r,
			source: i
		}] : [];
	}), o = () => {
		rm(n, a, r);
	};
	return a.forEach(({ source: e }) => function(e, t) {
		e.on("addfeature", t), e.on("removefeature", t), e.on("clear", t);
	}(e, o)), o(), a.map(({ layer: e }) => e);
}
function am(e, t, n) {
	let r = e.wfsDomainSourceLayerId;
	if (!r) return [];
	let i = e.wfsLayers.find((e) => e.id === r);
	if (!i) throw Error(`[gdp-tools] wfsDomainSourceLayerId "${r}" is missing from the catalog.`);
	let a = np(i, {
		catalog: e,
		visible: t[r] ?? function(e, t) {
			return e.wfsDomainLayerIds.some((e) => t[e]);
		}(e, t)
	});
	a.set(G, !0);
	let o = a.getSource();
	if (!o) throw Error(`[gdp-tools] WFS source layer "${r}" has no vector source.`);
	let s = en(e.wfsPictoUrlMaps[r]), c = tm + Math.max(e.wfsLayerIds.indexOf(r), 0), l = e.wfsDomainLayers.map((i) => {
		let a = e.wfsCluster.enabled ? ep(o, e, {
			catalog: e,
			domaines: i.domaines,
			attributeFilterValues: n,
			domainSourceLayerId: r
		}) : o;
		return op(i, {
			catalog: e,
			sourceLayerId: r,
			source: a,
			pointStyle: s,
			baseZIndex: c,
			attributeFilterValues: n,
			visible: t[i.id] ?? !1
		});
	});
	return [
		a,
		...im(e, r, n, l),
		...l
	];
}
function om(e = {}) {
	let t = e.catalog ?? W, { visibility: n = { RBF: !0 }, attributeFilterValues: r } = e, i = la(r), a = t.layers.map((e) => em(e, {
		catalog: t,
		visible: e.id === t.dataLayerId ? !1 : n[e.id] ?? !1
	})), o = t.wfsDomainLayers.length > 0 ? am(t, n, i) : t.wfsLayers.map((e) => ip(e, {
		catalog: t,
		visible: n[e.id] ?? !1,
		clusterGeometryFilter: {
			catalog: t,
			attributeFilterValues: i,
			domainSourceLayerId: e.id
		}
	})), c = t.annexLayers.map((e) => nd(e, {
		catalog: t,
		visible: n[e.id] ?? !1
	}));
	return new s({
		properties: {
			title: "Géodésie",
			name: fe,
			[pr]: t,
			[ca]: i
		},
		layers: [
			...a,
			...o,
			...c
		]
	});
}
// src/registerGeodesyOnMap.ts
function Q(e) {
	let t = e.getLayers().getArray().find((e) => e.get("name") === fe);
	return t instanceof s ? t : null;
}
function sm(e, t = {}) {
	let n = Q(e);
	n && e.removeLayer(n);
	let r = om({
		catalog: t.catalog,
		visibility: t.visibility,
		attributeFilterValues: t.attributeFilterValues
	});
	e.addLayer(r);
	let i = t.popup === !1, a = ul(e, {
		...typeof t.popup == "object" ? t.popup : {},
		disabled: i
	}), o = rs(e, t.catalog ?? q(e));
	return () => {
		o(), a(), e.removeLayer(r);
	};
}
// src/geodesyLayerVisibility.ts
function cm(e = ["RBF"], t = W) {
	let n = new Set(e), r = Object.fromEntries(t.layers.map((e) => [e.id, e.id !== t.dataLayerId && n.has(e.id)])), i = t.wfsDomainLayerIds.length > 0 ? Object.fromEntries(t.wfsDomainLayers.map((e) => [e.id, n.has(e.id)])) : Object.fromEntries(t.wfsLayers.map((e) => [e.id, n.has(e.id)]));
	t.wfsDomainSourceLayerId && (i[t.wfsDomainSourceLayerId] = t.wfsDomainLayerIds.some((e) => n.has(e)));
	let a = Object.fromEntries(t.annexLayers.map((e) => [e.id, n.has(e.id)]));
	return {
		...r,
		...i,
		...a
	};
}
function lm(e, t) {
	let n = e.get(b);
	return n ? ci(t).includes(n) : !1;
}
function um(e, t) {
	if (!e.wfsDomainSourceLayerId) return t;
	let n = e.wfsDomainLayerIds.some((e) => t[e]);
	return {
		...t,
		[e.wfsDomainSourceLayerId]: n
	};
}
function dm(e, t, n) {
	let r = um(n, t);
	e.getLayers().forEach((e) => {
		if (!lm(e, n)) return;
		let t = e.get(b), i = t === n.dataLayerId;
		e.setVisible(i ? !1 : r[t] ?? !1);
	});
}
function fm(e) {
	let t = q(e), n = cm([], t), r = Q(e);
	if (!r) return n;
	let i = { ...n };
	return r.getLayers().forEach((e) => {
		if (!lm(e, t)) return;
		let n = e.get(b);
		i[n] = e.getVisible();
	}), i;
}
function pm(e, t) {
	let n = Q(e);
	if (!n) return;
	let r = q(e);
	dm(n, {
		...fm(e),
		...t
	}, r);
}
function mm(e, t, n) {
	pm(e, { [t]: n });
}
function hm(e) {
	let t = q(e), n = fm(e);
	return t.uiLayers.some((e) => n[e.id]) || t.wfsDomainLayers.some((e) => n[e.id]) || t.wfsUiLayers.some((e) => n[e.id]) || t.annexUiLayers.some((e) => n[e.id]);
}
// src/geodesyWfsAttributeFilters.ts
function gm(e) {
	return e instanceof p && e.get("geodesyLayerKind") === "wfs" && e.get("geodesyWfsDataLayer") !== !0;
}
function _m(e) {
	e.getLayers().forEach((e) => {
		if (!gm(e)) return;
		let t = e.getSource();
		t instanceof oe && t.refresh();
	});
}
function eh(e) {
	return function(e) {
		let t = Q(e);
		return t ? t.get("geodesyWfsAttributeFilterValues") ?? null : null;
	}(e)?.values ?? {};
}
function th(e) {
	return lo(e.wfsAttributeFilters);
}
function nh(e, t) {
	let n = Q(e);
	if (!n) return;
	let r = n.get(ca);
	r || (r = { values: th(q(e)) }, n.set(ca, r)), r.values = { ...t }, ns(e), _m(n), n.getLayers().forEach((e) => {
		gm(e) && e.changed();
	});
}
function rh(e) {
	nh(e, th(q(e)));
}
// src/constants/geodesyExternalUrl.ts
var ih = "gdp-tools";
function $(e) {
	return e?.trim() || "gdp-tools";
}
function ah(e, t = ih) {
	let n = $(t), r = e.indexOf("#"), i = r >= 0 ? e.slice(0, r) : e, a = r >= 0 ? e.slice(r) : "";
	return `${i}${i.includes("?") ? "&" : "?"}source=${encodeURIComponent(n)}${a}`;
}
function oh(e = ih) {
	let t = $(e);
	return (e) => ah(e, t);
}
// src/annex/geodesyGdpRgp2FicheUrl.ts
var sh = "https://rgp.ign.fr/STATIONS/", ch = "Fiche RGP", lh = "Consulter la fiche station";
function uh(e, t = ih) {
	let n = e.trim();
	return n ? ah(`${sh}#${encodeURIComponent(n)}`, $(t)) : void 0;
}
// src/catalog/resolveGeodesyHitAttributeCatalog.ts
function dh(e, t, n = B) {
	let r = e.annexLayers.find((e) => e.id === t.layerId);
	return r ? z({
		attributeKeys: r.attributeKeys,
		titleKeys: r.titleKeys,
		labels: n.labels
	}) : n;
}
// src/wfs/geodesyWfsLoadingState.ts
function fh(e) {
	if (!e) return null;
	if (e instanceof oe) {
		let t = e.getSource();
		return t instanceof v ? t : null;
	}
	return e instanceof v ? e : null;
}
function ph(e) {
	let t = Q(e);
	if (!t) return [];
	let n = /* @__PURE__ */ new Set(), r = (e) => {
		if (e instanceof s) {
			e.getLayers().forEach(r);
			return;
		}
		if (!(e instanceof p)) return;
		let t = e.get(G) === !0, i = e.get(C) === "wfs";
		if (!t && !i) return;
		let a = fh(e.getSource());
		a && n.add(a);
	};
	return t.getLayers().forEach(r), [...n];
}
function mh(e) {
	let t = e.loading;
	if (t === !1 || t === void 0) return 0;
	let n = Number(t);
	return Number.isFinite(n) ? Math.max(0, n) : 0;
}
function hh(e) {
	let t = ph(e).reduce((e, t) => e + mh(t), 0);
	return {
		pendingCount: t,
		isLoading: t > 0
	};
}
function gh(e, t) {
	let n = [], r = 0, i = () => {
		t({
			pendingCount: r,
			isLoading: r > 0
		});
	}, a = () => {
		n.forEach(de), n.length = 0, r = 0;
		for (let t of ph(e)) n.push(t.on("featuresloadstart", () => {
			r += 1, i();
		}), t.on("featuresloadend", () => {
			r = Math.max(0, r - 1), i();
		}), t.on("featuresloaderror", () => {
			r = Math.max(0, r - 1), i();
		}));
		i();
	};
	a(), ph(e).length === 0 && window.setTimeout(a, 0);
	let o = [e.getLayers().on("add", (e) => {
		e.element.get("name") === "geodesyGroup" && a();
	}), e.getLayers().on("remove", (e) => {
		e.element.get("name") === "geodesyGroup" && a();
	})];
	return () => {
		n.forEach(de), o.forEach(de);
	};
}
function _h(e) {
	let t = hh(e), n = up(e);
	return {
		pendingCount: t.pendingCount + n.pendingCount,
		isLoading: t.isLoading || n.isLoading
	};
}
function eg(e, t) {
	let n = hh(e), r = up(e), i = () => {
		t({
			pendingCount: n.pendingCount + r.pendingCount,
			isLoading: n.isLoading || r.isLoading
		});
	}, a = gh(e, (e) => {
		n = e, i();
	}), o = dp(e, (e) => {
		r = e, i();
	});
	return i(), () => {
		a(), o();
	};
}
// src/report/geodesyPointPhotos.ts
function tg(e, t) {
	return R(e, t).filter(([e, t]) => I(e, t)).map(([e, n]) => {
		let r = n.trim();
		return {
			key: e,
			label: V(e, t),
			url: r,
			displayUrl: j(r)
		};
	});
}
// src/report/geodesyPointDisplay.ts
function ng(e, t) {
	let n = e.feature.getGeometry();
	if (n instanceof o) {
		let [e, t] = y(n.getCoordinates());
		return {
			longitude: e,
			latitude: t
		};
	}
	let r = e.feature.get("coordinate");
	if (r) {
		let [e, t] = y(r);
		return {
			longitude: e,
			latitude: t
		};
	}
	let [i, a] = y(t);
	return {
		longitude: i,
		latitude: a
	};
}
function rg(e) {
	return e.transformExternalUrl ? e.transformExternalUrl : oh($(e.externalUrlSource));
}
function ig(e, t, n) {
	if (n.layerId !== "GDP_RGP2") return e;
	let r = uh(String(t.nom ?? "").trim(), $(n.externalUrlSource));
	return r ? [...e, {
		label: ch,
		value: lh,
		href: r
	}] : e;
}
function ag(e, t, n, r) {
	let i = t.trim(), a = V(e, n), o = rg(r);
	if (r.layerId === "GDP_RGP2" && e.toLowerCase() === "dispo") return {
		label: a,
		value: i,
		dispoStates: lu(i)
	};
	if (sr(e)) {
		let e = on(i, {
			pictoUrlMaps: r.pictoUrlMaps ?? E,
			layerId: r.layerId
		});
		return e ? {
			label: a,
			value: i,
			isPicto: !0,
			href: o(e),
			imageUrl: e,
			displayImageUrl: j(e)
		} : {
			label: a,
			value: i,
			isPicto: !0
		};
	}
	return I(e, t) ? {
		label: a,
		value: i,
		href: o(i),
		imageUrl: i,
		displayImageUrl: j(i)
	} : {
		label: a,
		value: i,
		...F(e, t) ? { href: o(i) } : {}
	};
}
function og(e, t) {
	let n = e.picto ?? e.PICTO;
	if (n == null || String(n).trim() === "") return;
	let r = String(n).trim(), i = on(r, {
		pictoUrlMaps: t.pictoUrlMaps ?? E,
		layerId: t.layerId
	});
	if (!i) return;
	let a = rg(t);
	return {
		value: r,
		imageUrl: i,
		displayImageUrl: j(i),
		href: a(i)
	};
}
function sg(e, t = {}) {
	let n = t.attributeCatalog ?? B;
	return U(R(e, n), n).map(([e, r]) => ag(e, r, n, t));
}
function cg(e, t = B, n = {}) {
	let r = e.feature.getProperties(), i = [`Couche : ${e.layerTitle}`], a = n.layerId ?? e.layerId;
	return U(R(r, t), t).forEach(([e, n]) => {
		let r = function(e, t, n) {
			let r = t.trim();
			return n.layerId === "GDP_RGP2" && e.toLowerCase() === "dispo" ? du(r) : r;
		}(e, n, { layerId: a });
		i.push(`${V(e, t)} : ${r}`);
	}), i.join("\n");
}
function lg(e, t) {
	let n = t.attributeCatalog ?? B;
	return t.geodesyCatalog ? dh(t.geodesyCatalog, e, n) : n;
}
function ug(e, t = {}) {
	let n = lg(e, t), r = tg(e.feature.getProperties(), n).map((e) => e.url);
	r.length !== 0 && M(r).catch(() => void 0);
}
function dg(e, t, n = {}) {
	let r = lg(e, n), i = e.feature.getProperties(), { longitude: a, latitude: o } = ng(e, t), s = {
		...n,
		attributeCatalog: r,
		layerId: n.layerId ?? e.layerId
	}, c = og(i, s);
	return {
		title: H(i, r),
		titlePicto: c,
		layerTitle: e.layerTitle,
		longitude: a,
		latitude: o,
		attributes: ig(sg(i, s), i, s),
		photos: tg(i, r),
		comment: cg(e, r, { layerId: s.layerId })
	};
}
function fg(e, t = {}) {
	let n = t.attributeCatalog ?? B;
	return {
		title: H(e, n),
		titlePicto: og(e, {
			...t,
			attributeCatalog: n
		})
	};
}
function pg(e, t) {
	return `${t.toFixed(5)}° N, ${e.toFixed(5)}° E`;
}
function mg(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) n === "geometry" || typeof r == "object" && r || (t[n] = r);
	return t;
}
function hg(e, t, n = {}) {
	let r = mg(e.feature.getProperties());
	return {
		...dg(e, t, n),
		layerId: e.layerId,
		properties: r,
		geodesyId: function(e) {
			let t = e.id ?? e.ID;
			if (t != null) return String(t).trim() || void 0;
		}(r)
	};
}
export { mu as $, pt as $n, fi as $t, pm as A, M as An, ns as At, df as B, gt as Bn, lo as Bt, rh as C, tr as Cn, us as Ct, fm as D, fn as Dn, cs as Dt, cm as E, _n as En, ls as Et, fp as F, cn as Fn, J as Ft, fd as G, en as Gn, mi as Gt, _d as H, _t as Hn, so as Ht, up as I, E as In, q as It, _u as J, dt as Jn, di as Jt, pd as K, C as Kn, ta as Kt, dp as L, sn as Ln, ua as Lt, sm as M, j as Mn, rs as Mt, om as N, ln as Nn, mo as Nt, hm as O, er as On, fs as Ot, em as P, D as Pn, _o as Pt, fu as Q, ft as Qn, K as Qt, ip as R, an as Rn, ca as Rt, $ as S, F as Sn, as as St, nh as T, nr as Tn, ss as Tt, gd as U, w as Un, no as Ut, lf as V, mt as Vn, la as Vt, md as W, ht as Wn, da as Wt, su as X, ct as Xn, li as Xt, X as Y, st as Yn, G as Yt, du as Z, lt as Zn, ui as Zt, sh as _, R as _n, tc as _t, cg as a, si as an, _e as ar, iu as at, ah as b, I as bn, hs as bt, tg as c, z as cn, he as cr, cl as ct, hh as d, H as dn, tt as dr, sl as dt, W as en, at as er, lu as et, eg as f, U as fn, x as fr, el as ft, lh as g, cr as gn, sc as gt, ch as h, or as hn, pe as hr, ic as ht, ng as i, oi as in, S as ir, nu as it, Q as j, hn as jn, ts as jt, mm as k, mn as kn, os as kt, ph as l, V as ln, ge as lr, al as lt, dh as m, lr as mn, nt as mr, hc as mt, dg as n, ai as nn, it as nr, uu as nt, pg as o, B as on, fe as or, hl as ot, gh as p, rr as pn, et as pr, _c as pt, nd as q, ut as qn, na as qt, fg as r, ci as rn, rt as rr, tu as rt, ug as s, ur as sn, b as sr, ul as st, hg as t, pr as tn, ot as tr, pu as tt, _h as u, fr as un, me as ur, ol as ut, uh as v, P as vn, rc as vt, eh as w, N as wn, ds as wt, oh as x, sr as xn, ps as xt, ih as y, ar as yn, ms as yt, pf as z, on as zn, co as zt };
