var wms_layers = [];


        var lyr_OpenStreetMapcopy_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap copy',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__Layer_1kml_1 = new ol.format.GeoJSON();
var features__Layer_1kml_1 = format__Layer_1kml_1.readFeatures(json__Layer_1kml_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__Layer_1kml_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__Layer_1kml_1.addFeatures(features__Layer_1kml_1);
var lyr__Layer_1kml_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__Layer_1kml_1, 
                style: style__Layer_1kml_1,
                popuplayertitle: 'ใหม่ยัง_Layer_1.kml',
                interactive: true,
                title: '<img src="styles/legend/_Layer_1kml_1.png" /> ใหม่ยัง_Layer_1.kml'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'เสาไฟ',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> เสาไฟ'
            });
var format__Layer_1_3 = new ol.format.GeoJSON();
var features__Layer_1_3 = format__Layer_1_3.readFeatures(json__Layer_1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__Layer_1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__Layer_1_3.addFeatures(features__Layer_1_3);
var lyr__Layer_1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__Layer_1_3, 
                style: style__Layer_1_3,
                popuplayertitle: 'ใหม่ยัง_Layer_1',
                interactive: true,
                title: '<img src="styles/legend/_Layer_1_3.png" /> ใหม่ยัง_Layer_1'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'เนินชะลอ',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> เนินชะลอ'
            });
var format_1_5 = new ol.format.GeoJSON();
var features_1_5 = format_1_5.readFeatures(json_1_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1_5.addFeatures(features_1_5);
var lyr_1_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1_5, 
                style: style_1_5,
                popuplayertitle: 'ป้าย1',
                interactive: true,
                title: '<img src="styles/legend/1_5.png" /> ป้าย1'
            });
var format__6 = new ol.format.GeoJSON();
var features__6 = format__6.readFeatures(json__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__6.addFeatures(features__6);
var lyr__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__6, 
                style: style__6,
                popuplayertitle: 'ถังขยะ',
                interactive: true,
                title: '<img src="styles/legend/_6.png" /> ถังขยะ'
            });
var group_group1 = new ol.layer.Group({
                                layers: [lyr__Layer_1kml_1,lyr__2,lyr__Layer_1_3,lyr__4,lyr_1_5,lyr__6,],
                                fold: 'open',
                                title: 'group1'});

lyr_OpenStreetMapcopy_0.setVisible(true);lyr__Layer_1kml_1.setVisible(true);lyr__2.setVisible(true);lyr__Layer_1_3.setVisible(true);lyr__4.setVisible(true);lyr_1_5.setVisible(true);lyr__6.setVisible(true);
var layersList = [lyr_OpenStreetMapcopy_0,group_group1];
lyr__Layer_1kml_1.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'pdfmaps_photos': 'pdfmaps_photos', 'Photo Name': 'Photo Name', 'Photo Date': 'Photo Date', 'Photo Timestamp': 'Photo Timestamp', 'Photo Location': 'Photo Location', 'Photo Altitude': 'Photo Altitude', 'Photo Orientation': 'Photo Orientation', 'Device Type': 'Device Type', });
lyr__2.set('fieldAliases', {'fid': 'fid', 'เสาไฟ LED': 'เสาไฟ LED', '2025-08-24T21:42:58+07:00': '2025-08-24T21:42:58+07:00', '16.4581948511892': '16.4581948511892', '102.812186350848': '102.812186350848', '16.4581948511892_1': '16.4581948511892_1', '102.812186350848_1': '102.812186350848_1', 'เสาไฟถนน สภาพดี อยู่ใกล้ต้นไม้ มีกิ่งไม้พาด': 'เสาไฟถนน สภาพดี อยู่ใกล้ต้นไม้ มีกิ่งไม้พาด', '179.997452': '179.997452', });
lyr__Layer_1_3.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr__4.set('fieldAliases', {'fid': 'fid', 'เนินชะลอความเร็ว': 'เนินชะลอความเร็ว', '2025-08-24T21:21:12+07:00': '2025-08-24T21:21:12+07:00', '16.4509631680677': '16.4509631680677', '102.813772502444': '102.813772502444', '16.4509631680677_1': '16.4509631680677_1', '102.813772502444_1': '102.813772502444_1', 'เนินชะลอความเร็ว ปานกลาง ขนาดเล็ก อยู่ก่อนทางแยก': 'เนินชะลอความเร็ว ปานกลาง ขนาดเล็ก อยู่ก่อนทางแยก', '177.387619': '177.387619', });
lyr_1_5.set('fieldAliases', {'fid': 'fid', 'กล้องวงจรปิด': 'กล้องวงจรปิด', '2025-09-13T18:51:45+07:00': '2025-09-13T18:51:45+07:00', '16.4616195286646': '16.4616195286646', '102.811500473202': '102.811500473202', '16.4616195286646_1': '16.4616195286646_1', '102.811500473202_1': '102.811500473202_1', 'field_7': 'field_7', '171.666458': '171.666458', });
lyr__6.set('fieldAliases', {'fid': 'fid', 'จุดทิ้งขยะขนาดใหญ่': 'จุดทิ้งขยะขนาดใหญ่', '2025-08-24T21:33:37+07:00': '2025-08-24T21:33:37+07:00', '16.4533604880872': '16.4533604880872', '102.813923920889': '102.813923920889', '16.4533604880872_1': '16.4533604880872_1', '102.813923920889_1': '102.813923920889_1', 'จุดทิ้งขยะขนาดใหญ่  จำนวน 14 ถัง มีกลิ่นเหม็น': 'จุดทิ้งขยะขนาดใหญ่  จำนวน 14 ถัง มีกลิ่นเหม็น', '178.504822': '178.504822', });
lyr__Layer_1kml_1.set('fieldImages', {'fid': '', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'pdfmaps_photos': 'TextEdit', 'Photo Name': 'TextEdit', 'Photo Date': 'TextEdit', 'Photo Timestamp': 'TextEdit', 'Photo Location': 'TextEdit', 'Photo Altitude': 'TextEdit', 'Photo Orientation': 'TextEdit', 'Device Type': 'TextEdit', });
lyr__2.set('fieldImages', {'fid': '', 'เสาไฟ LED': 'TextEdit', '2025-08-24T21:42:58+07:00': 'DateTime', '16.4581948511892': 'TextEdit', '102.812186350848': 'TextEdit', '16.4581948511892_1': 'TextEdit', '102.812186350848_1': 'TextEdit', 'เสาไฟถนน สภาพดี อยู่ใกล้ต้นไม้ มีกิ่งไม้พาด': 'TextEdit', '179.997452': 'TextEdit', });
lyr__Layer_1_3.set('fieldImages', {'fid': '', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr__4.set('fieldImages', {'fid': '', 'เนินชะลอความเร็ว': 'TextEdit', '2025-08-24T21:21:12+07:00': 'DateTime', '16.4509631680677': 'TextEdit', '102.813772502444': 'TextEdit', '16.4509631680677_1': 'TextEdit', '102.813772502444_1': 'TextEdit', 'เนินชะลอความเร็ว ปานกลาง ขนาดเล็ก อยู่ก่อนทางแยก': 'TextEdit', '177.387619': 'TextEdit', });
lyr_1_5.set('fieldImages', {'fid': '', 'กล้องวงจรปิด': 'TextEdit', '2025-09-13T18:51:45+07:00': 'DateTime', '16.4616195286646': 'TextEdit', '102.811500473202': 'TextEdit', '16.4616195286646_1': 'TextEdit', '102.811500473202_1': 'TextEdit', 'field_7': 'TextEdit', '171.666458': 'TextEdit', });
lyr__6.set('fieldImages', {'fid': '', 'จุดทิ้งขยะขนาดใหญ่': 'TextEdit', '2025-08-24T21:33:37+07:00': 'DateTime', '16.4533604880872': 'TextEdit', '102.813923920889': 'TextEdit', '16.4533604880872_1': 'TextEdit', '102.813923920889_1': 'TextEdit', 'จุดทิ้งขยะขนาดใหญ่  จำนวน 14 ถัง มีกลิ่นเหม็น': 'TextEdit', '178.504822': 'TextEdit', });
lyr__Layer_1kml_1.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'pdfmaps_photos': 'no label', 'Photo Name': 'no label', 'Photo Date': 'no label', 'Photo Timestamp': 'no label', 'Photo Location': 'no label', 'Photo Altitude': 'no label', 'Photo Orientation': 'no label', 'Device Type': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', 'เสาไฟ LED': 'no label', '2025-08-24T21:42:58+07:00': 'no label', '16.4581948511892': 'no label', '102.812186350848': 'no label', '16.4581948511892_1': 'no label', '102.812186350848_1': 'no label', 'เสาไฟถนน สภาพดี อยู่ใกล้ต้นไม้ มีกิ่งไม้พาด': 'no label', '179.997452': 'no label', });
lyr__Layer_1_3.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr__4.set('fieldLabels', {'fid': 'no label', 'เนินชะลอความเร็ว': 'no label', '2025-08-24T21:21:12+07:00': 'no label', '16.4509631680677': 'no label', '102.813772502444': 'no label', '16.4509631680677_1': 'no label', '102.813772502444_1': 'no label', 'เนินชะลอความเร็ว ปานกลาง ขนาดเล็ก อยู่ก่อนทางแยก': 'no label', '177.387619': 'no label', });
lyr_1_5.set('fieldLabels', {'fid': 'no label', 'กล้องวงจรปิด': 'no label', '2025-09-13T18:51:45+07:00': 'no label', '16.4616195286646': 'no label', '102.811500473202': 'no label', '16.4616195286646_1': 'no label', '102.811500473202_1': 'no label', 'field_7': 'no label', '171.666458': 'no label', });
lyr__6.set('fieldLabels', {'fid': 'no label', 'จุดทิ้งขยะขนาดใหญ่': 'no label', '2025-08-24T21:33:37+07:00': 'no label', '16.4533604880872': 'no label', '102.813923920889': 'no label', '16.4533604880872_1': 'no label', '102.813923920889_1': 'no label', 'จุดทิ้งขยะขนาดใหญ่  จำนวน 14 ถัง มีกลิ่นเหม็น': 'no label', '178.504822': 'no label', });
lyr__6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});