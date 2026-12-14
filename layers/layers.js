var wms_layers = [];


        var lyr_Satelit_0 = new ol.layer.Tile({
            'title': 'Satelit',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Hybrid_1 = new ol.layer.Tile({
            'title': 'Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PotensiAirTanahLuasTotal_2 = new ol.format.GeoJSON();
var features_PotensiAirTanahLuasTotal_2 = format_PotensiAirTanahLuasTotal_2.readFeatures(json_PotensiAirTanahLuasTotal_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiAirTanahLuasTotal_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiAirTanahLuasTotal_2.addFeatures(features_PotensiAirTanahLuasTotal_2);
var lyr_PotensiAirTanahLuasTotal_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiAirTanahLuasTotal_2, 
                style: style_PotensiAirTanahLuasTotal_2,
                popuplayertitle: 'Potensi Air Tanah (Luas Total)',
                interactive: true,
    title: 'Potensi Air Tanah (Luas Total)<br />\
    <img src="styles/legend/PotensiAirTanahLuasTotal_2_0.png" /> Rendah<br />\
    <img src="styles/legend/PotensiAirTanahLuasTotal_2_1.png" /> Sedang<br />\
    <img src="styles/legend/PotensiAirTanahLuasTotal_2_2.png" /> Tinggi<br />' });
var format_PotensiAirTanahLuasPerDesa_3 = new ol.format.GeoJSON();
var features_PotensiAirTanahLuasPerDesa_3 = format_PotensiAirTanahLuasPerDesa_3.readFeatures(json_PotensiAirTanahLuasPerDesa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiAirTanahLuasPerDesa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiAirTanahLuasPerDesa_3.addFeatures(features_PotensiAirTanahLuasPerDesa_3);
var lyr_PotensiAirTanahLuasPerDesa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiAirTanahLuasPerDesa_3, 
                style: style_PotensiAirTanahLuasPerDesa_3,
                popuplayertitle: 'Potensi Air Tanah (Luas Per Desa)',
                interactive: true,
    title: 'Potensi Air Tanah (Luas Per Desa)<br />\
    <img src="styles/legend/PotensiAirTanahLuasPerDesa_3_0.png" /> Rendah<br />\
    <img src="styles/legend/PotensiAirTanahLuasPerDesa_3_1.png" /> Sedang<br />\
    <img src="styles/legend/PotensiAirTanahLuasPerDesa_3_2.png" /> Tinggi<br />' });
var format_RelKeretaApi_4 = new ol.format.GeoJSON();
var features_RelKeretaApi_4 = format_RelKeretaApi_4.readFeatures(json_RelKeretaApi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RelKeretaApi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RelKeretaApi_4.addFeatures(features_RelKeretaApi_4);
var lyr_RelKeretaApi_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RelKeretaApi_4, 
                style: style_RelKeretaApi_4,
                popuplayertitle: 'Rel Kereta Api',
                interactive: false,
                title: '<img src="styles/legend/RelKeretaApi_4.png" /> Rel Kereta Api'
            });
var format_JalanKebun_5 = new ol.format.GeoJSON();
var features_JalanKebun_5 = format_JalanKebun_5.readFeatures(json_JalanKebun_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKebun_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKebun_5.addFeatures(features_JalanKebun_5);
var lyr_JalanKebun_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKebun_5, 
                style: style_JalanKebun_5,
                popuplayertitle: 'Jalan Kebun',
                interactive: false,
                title: '<img src="styles/legend/JalanKebun_5.png" /> Jalan Kebun'
            });
var format_JalanPermukiman_6 = new ol.format.GeoJSON();
var features_JalanPermukiman_6 = format_JalanPermukiman_6.readFeatures(json_JalanPermukiman_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanPermukiman_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanPermukiman_6.addFeatures(features_JalanPermukiman_6);
var lyr_JalanPermukiman_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanPermukiman_6, 
                style: style_JalanPermukiman_6,
                popuplayertitle: 'Jalan Permukiman',
                interactive: false,
                title: '<img src="styles/legend/JalanPermukiman_6.png" /> Jalan Permukiman'
            });
var format_JalanLokalTersier_7 = new ol.format.GeoJSON();
var features_JalanLokalTersier_7 = format_JalanLokalTersier_7.readFeatures(json_JalanLokalTersier_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanLokalTersier_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanLokalTersier_7.addFeatures(features_JalanLokalTersier_7);
var lyr_JalanLokalTersier_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanLokalTersier_7, 
                style: style_JalanLokalTersier_7,
                popuplayertitle: 'Jalan Lokal (Tersier)',
                interactive: false,
                title: '<img src="styles/legend/JalanLokalTersier_7.png" /> Jalan Lokal (Tersier)'
            });
var format_JalanKabupatenSekunder_8 = new ol.format.GeoJSON();
var features_JalanKabupatenSekunder_8 = format_JalanKabupatenSekunder_8.readFeatures(json_JalanKabupatenSekunder_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKabupatenSekunder_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKabupatenSekunder_8.addFeatures(features_JalanKabupatenSekunder_8);
var lyr_JalanKabupatenSekunder_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKabupatenSekunder_8, 
                style: style_JalanKabupatenSekunder_8,
                popuplayertitle: 'Jalan Kabupaten (Sekunder)',
                interactive: false,
                title: '<img src="styles/legend/JalanKabupatenSekunder_8.png" /> Jalan Kabupaten (Sekunder)'
            });
var format_JalanNasionalArteriPrimer_9 = new ol.format.GeoJSON();
var features_JalanNasionalArteriPrimer_9 = format_JalanNasionalArteriPrimer_9.readFeatures(json_JalanNasionalArteriPrimer_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanNasionalArteriPrimer_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanNasionalArteriPrimer_9.addFeatures(features_JalanNasionalArteriPrimer_9);
var lyr_JalanNasionalArteriPrimer_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanNasionalArteriPrimer_9, 
                style: style_JalanNasionalArteriPrimer_9,
                popuplayertitle: 'Jalan Nasional (Arteri Primer)',
                interactive: false,
                title: '<img src="styles/legend/JalanNasionalArteriPrimer_9.png" /> Jalan Nasional (Arteri Primer)'
            });
var format_BatasDesa_10 = new ol.format.GeoJSON();
var features_BatasDesa_10 = format_BatasDesa_10.readFeatures(json_BatasDesa_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_10.addFeatures(features_BatasDesa_10);
var lyr_BatasDesa_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_10, 
                style: style_BatasDesa_10,
                popuplayertitle: 'Batas Desa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_10.png" /> Batas Desa'
            });
var format_BatasKecamatan_11 = new ol.format.GeoJSON();
var features_BatasKecamatan_11 = format_BatasKecamatan_11.readFeatures(json_BatasKecamatan_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_11.addFeatures(features_BatasKecamatan_11);
var lyr_BatasKecamatan_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_11, 
                style: style_BatasKecamatan_11,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasKecamatan_11.png" /> Batas Kecamatan'
            });
var group_BatasWilayah = new ol.layer.Group({
                                layers: [lyr_BatasDesa_10,lyr_BatasKecamatan_11,],
                                fold: 'open',
                                title: 'Batas Wilayah'});
var group_JaringanJalanSungai = new ol.layer.Group({
                                layers: [lyr_RelKeretaApi_4,lyr_JalanKebun_5,lyr_JalanPermukiman_6,lyr_JalanLokalTersier_7,lyr_JalanKabupatenSekunder_8,lyr_JalanNasionalArteriPrimer_9,],
                                fold: 'close',
                                title: 'Jaringan Jalan & Sungai'});
var group_PotensiAirTanah = new ol.layer.Group({
                                layers: [lyr_PotensiAirTanahLuasTotal_2,lyr_PotensiAirTanahLuasPerDesa_3,],
                                fold: 'open',
                                title: 'Potensi Air Tanah'});

lyr_Satelit_0.setVisible(true);lyr_Hybrid_1.setVisible(true);lyr_PotensiAirTanahLuasTotal_2.setVisible(true);lyr_PotensiAirTanahLuasPerDesa_3.setVisible(true);lyr_RelKeretaApi_4.setVisible(true);lyr_JalanKebun_5.setVisible(true);lyr_JalanPermukiman_6.setVisible(true);lyr_JalanLokalTersier_7.setVisible(true);lyr_JalanKabupatenSekunder_8.setVisible(true);lyr_JalanNasionalArteriPrimer_9.setVisible(true);lyr_BatasDesa_10.setVisible(true);lyr_BatasKecamatan_11.setVisible(true);
var layersList = [lyr_Satelit_0,lyr_Hybrid_1,group_PotensiAirTanah,group_JaringanJalanSungai,group_BatasWilayah];
lyr_PotensiAirTanahLuasTotal_2.set('fieldAliases', {'fid': 'fid', 'Kategori': 'Kategori', 'Luasan(Ha)': 'Luasan(Ha)', });
lyr_PotensiAirTanahLuasPerDesa_3.set('fieldAliases', {'fid': 'fid', 'Kategori': 'Kategori', 'WADMKD': 'WADMKD', 'LuasPerDes': 'LuasPerDes', });
lyr_RelKeretaApi_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'Jalan': 'Jalan', });
lyr_JalanKebun_5.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'Jalan': 'Jalan', });
lyr_JalanPermukiman_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'Jalan': 'Jalan', });
lyr_JalanLokalTersier_7.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'Jalan': 'Jalan', });
lyr_JalanKabupatenSekunder_8.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'Jalan': 'Jalan', });
lyr_JalanNasionalArteriPrimer_9.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'Jalan': 'Jalan', });
lyr_BatasDesa_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'REMARK': 'REMARK', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', });
lyr_BatasKecamatan_11.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'REMARK': 'REMARK', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', });
lyr_PotensiAirTanahLuasTotal_2.set('fieldImages', {'fid': '', 'Kategori': '', 'Luasan(Ha)': '', });
lyr_PotensiAirTanahLuasPerDesa_3.set('fieldImages', {'fid': '', 'Kategori': '', 'WADMKD': '', 'LuasPerDes': '', });
lyr_RelKeretaApi_4.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'Jalan': '', });
lyr_JalanKebun_5.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'Jalan': '', });
lyr_JalanPermukiman_6.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'Jalan': '', });
lyr_JalanLokalTersier_7.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'Jalan': '', });
lyr_JalanKabupatenSekunder_8.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'Jalan': '', });
lyr_JalanNasionalArteriPrimer_9.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'Jalan': '', });
lyr_BatasDesa_10.set('fieldImages', {'fid': '', 'OBJECTID': '', 'REMARK': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', });
lyr_BatasKecamatan_11.set('fieldImages', {'fid': '', 'OBJECTID': '', 'REMARK': '', 'WADMKC': '', 'WADMKK': '', 'WADMPR': '', });
lyr_PotensiAirTanahLuasTotal_2.set('fieldLabels', {'fid': 'hidden field', 'Kategori': 'inline label - visible with data', 'Luasan(Ha)': 'inline label - visible with data', });
lyr_PotensiAirTanahLuasPerDesa_3.set('fieldLabels', {'fid': 'hidden field', 'Kategori': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'LuasPerDes': 'inline label - visible with data', });
lyr_RelKeretaApi_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'Jalan': 'no label', });
lyr_JalanKebun_5.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'Jalan': 'no label', });
lyr_JalanPermukiman_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'Jalan': 'no label', });
lyr_JalanLokalTersier_7.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'Jalan': 'no label', });
lyr_JalanKabupatenSekunder_8.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'Jalan': 'no label', });
lyr_JalanNasionalArteriPrimer_9.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'Jalan': 'no label', });
lyr_BatasDesa_10.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'REMARK': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'hidden field', });
lyr_BatasKecamatan_11.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'REMARK': 'hidden field', 'WADMKC': 'hidden field', 'WADMKK': 'hidden field', 'WADMPR': 'hidden field', });
lyr_BatasKecamatan_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});