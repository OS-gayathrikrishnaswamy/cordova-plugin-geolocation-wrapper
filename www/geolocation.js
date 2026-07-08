var exec = require('cordova/exec');
    
    var GeolocationWrapper = {
        /**
         * Get the device's current position
         * @param {Object} options - Geolocation options
         * @returns {Promise} Promise resolving to position object
         */
        getCurrentPosition: function(options) {
            return new Promise(function(resolve, reject) {
                var success = function(position) {
                    // Ensure consistent structure with Capacitor
                    resolve({
                        coords: {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                            accuracy: position.coords.accuracy,
                            altitude: position.coords.altitude,
                            altitudeAccuracy: position.coords.altitudeAccuracy,
                            heading: position.coords.heading,
                            speed: position.coords.speed
                        },
                        timestamp: position.timestamp
                    });
                };
                
                var error = function(err) {
                    reject({
                        code: err.code,
                        message: err.message
                    });
                };
                
                exec(success, error, 'Geolocation', 'getLocation', [options]);
            });
        }
    };
    
    module.exports = GeolocationWrapper;
