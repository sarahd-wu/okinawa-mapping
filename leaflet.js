map.on('zoomend', function() {
    var newZoom = map.getZoom();
    console.log("Map zoomed to level: " + newZoom + "lat long:" + map.getBounds());
});