#!/bin/bash
set -e

# Default values
BUILD_TOOL="next"
MEGA_APP_NAME=""
FRAMEWORK="react"
FRAMEWORK_VERSION="latest"
PKG_MANAGER="npm"
TAG="latest"

# Import install function
source "./scripts/install-dependencies-with-retries.sh"

# Options
# e.g.
# $ ./mega-app-install.sh --build-tool react --build-tool-version latest --name react-latest-next-latest-node-18-ts --framework next --framework-version latest --pkg-manager npm
# $ ./mega-app-install.sh -B react -b latest -l typescript -n react-latest-next-latest-node-18-ts -F next -f latest -P npm -p latest
# $ ./mega-app-install.sh -n react-latest-next-latest-node-18-ts

while [[ $# -gt 0 ]]; do
    case $1 in
    -B | --build-tool)
        BUILD_TOOL=$2
        shift
        ;;
    -b | --build-tool-version)
        BUILD_TOOL_VERSION=$2
        shift
        ;;
    -n | --name)
        MEGA_APP_NAME=$2
        shift
        ;;
    -F | --framework)
        FRAMEWORK=$2
        shift
        ;;
    -f | --framework-version)
        FRAMEWORK_VERSION=$2
        shift
        ;;
    -P | --pkg-manager)
        PKG_MANAGER=$2
        shift
        ;;
    -t | --tag)
        TAG=$2
        shift
        ;;
    -h | --help)
        echo "Usage: mega-app-create-app.sh [OPTIONS]"
        echo "Options:"
        echo "  -B, --build-tool            Specify the build tool: next, next, vite, angular-cli, vue-cli, nuxt, react-native-cli, expo. (default: next)"
        echo "  -b, --build-tool-version    Specify the build tool version (default: latest)"
        echo "  -n, --name                  Specify the mega app name (required)"
        echo "  -F, --framework             Specify the framework: react, angular, vue, react-native (default: react)"
        echo "  -f, --framework-version     Specify the framework version (default: latest)"
        echo "  -P, --pkg-manager           Specify the package manager: npm, yarn (default: npm)"
        echo "  -t, --tag                   Specify the tag (default: latest)"
        echo "  -h, --help                  Show help message"
        exit 0
        ;;
    *)
        echo "Unknown option: $1"
        exit 1
        ;;
    esac
    shift
done

echo "##########################"
echo "# Start Mega App Install #"
echo "##########################"

TAGGED_UI_FRAMEWORK="@aws-amplify/ui-$FRAMEWORK@$TAG"
DEPENDENCIES="$FRAMEWORK@$FRAMEWORK_VERSION $TAGGED_UI_FRAMEWORK aws-amplify"

echo "cd ./mega-apps/${MEGA_APP_NAME}"
cd "./mega-apps/${MEGA_APP_NAME}"

if [ "$FRAMEWORK" == 'react' ]; then
    # add react-dom
    DEPENDENCIES="$DEPENDENCIES react-dom@$FRAMEWORK_VERSION @aws-amplify/ui-react-liveness@$TAG @aws-amplify/ui-react-storage@$TAG @aws-amplify/ui-react-geo@$TAG @aws-amplify/ui-react-notifications@$TAG @aws-amplify/geo"
    echo "DEPENDENCIES=$DEPENDENCIES"

    if [ "$BUILD_TOOL" == 'vite' ]; then
        # https://vite.dev/guide/troubleshooting.html#module-externalized-for-browser-compatibility
        # Fixes `EventEmitter is not a constructor`` error with geocoder package
        DEPENDENCIES="$DEPENDENCIES events"
        echo "DEPENDENCIES=$DEPENDENCIES"
    fi

elif [ "$FRAMEWORK" == 'angular' ]; then
    # remove angular since it's deprecated https://www.npmjs.com/package/angular
    # We've install @amplify/cli when creating the app
    DEPENDENCIES="$TAGGED_UI_FRAMEWORK aws-amplify"
    
    # Angular 21+ requires zone.js to be explicitly installed
    if [[ "$FRAMEWORK_VERSION" == "latest" || "$FRAMEWORK_VERSION" -ge 21 ]]; then
        DEPENDENCIES="$DEPENDENCIES zone.js"
    fi
    
    echo "DEPENDENCIES=$DEPENDENCIES"
fi

DEV_DEPENDENCIES=""
if [[ "$FRAMEWORK" == 'vue' && "$BUILD_TOOL" == 'vue-cli' ]]; then
    # Vue CLI 5 is in maintenance mode and still scaffolds typescript ~4.5.5 (2021).
    # Build the mega app with a current TypeScript, matching the version this repo uses,
    # instead of testing against that stale default. TypeScript 4.5 can no longer parse
    # typings in current dependencies, e.g. @babel/types >= 7.29.15 uses TS 4.7+ syntax
    # (https://github.com/babel/babel/pull/18670).
    DEV_DEPENDENCIES="typescript@~5.9.3"
    echo "DEV_DEPENDENCIES=$DEV_DEPENDENCIES"
fi

if [ "$PKG_MANAGER" == 'yarn' ]; then
    echo "yarn version"
    yarn -v
    echo "yarn set version latest"
    yarn set version latest
    echo "yarn version"
    yarn -v
    echo "yarn add $DEPENDENCIES"
    yarn add $DEPENDENCIES
    if [ -n "$DEV_DEPENDENCIES" ]; then
        echo "yarn add -D $DEV_DEPENDENCIES"
        yarn add -D $DEV_DEPENDENCIES
    fi
else
    if [[ "$FRAMEWORK" == "react-native" ]]; then
        # async-storage v3.0.0+ requires Gradle 7.6.3+, pin to 2.x for compatibility
        DEPENDENCIES="$TAGGED_UI_FRAMEWORK @aws-amplify/react-native aws-amplify @react-native-community/netinfo @react-native-async-storage/async-storage@^2.2.0 react-native-get-random-values@1.11.0 react-native-url-polyfill"

        # The React Native CLI template for 0.89+ installs @react-native-community/cli 21, which
        # registers the platform commands (run-android, log-android) itself, and no longer lists
        # the cli-platform-* packages that CLI 20 needs to find them. Keep the template's CLI there.
        if [[ "$BUILD_TOOL" == "cli" && ( "$FRAMEWORK_VERSION" == "latest" || ! "$FRAMEWORK_VERSION" < "0.89" ) ]]; then
            echo "Keep the @react-native-community/cli version installed by the template"
        else
            DEPENDENCIES="$DEPENDENCIES @react-native-community/cli@20.1.1"
        fi

        # react-native-safe-area-context v5 is required for >= 0.74
        if [[ "$FRAMEWORK_VERSION" == "latest" || $FRAMEWORK_VERSION > "0.74" ]]; then
            DEPENDENCIES="$DEPENDENCIES react-native-safe-area-context"
        else
            DEPENDENCIES="$DEPENDENCIES react-native-safe-area-context@^4.2.5"
        fi;

        # expo-asset is nested under expo/node_modules in expo 52, causing Metro resolution issues
        if [[ "$BUILD_TOOL" == "expo" && $BUILD_TOOL_VERSION > "51" ]]; then
            DEPENDENCIES="$DEPENDENCIES expo-asset"
        fi

        echo "npm install $DEPENDENCIES"
        install_dependencies_with_retries npm "$DEPENDENCIES"
        if [[ "$BUILD_TOOL" == "expo" ]]; then
            if [[ "$FRAMEWORK_VERSION" == "0.77" ]]; then
                # Expo SDK version 52.0.27 supports RN 0.76 and 0.77 but installs 0.76 by default https://expo.dev/changelog/2025-01-21-react-native-0.77#2-install-updated-packages
                echo "npx expo install react-native@~0.77.1"
                npx expo install react-native@~0.77.1
            elif [[ "$FRAMEWORK_VERSION" == "0.75" ]]; then
                # Expo SDK version 51.0.0 supports RN 0.74 and 0.75 but installs 0.74 by default https://expo.dev/changelog/2024/08-14-react-native-0.75#2-install-updated-packages
                echo "npx expo install react-native@~0.75.0"
                npx expo install react-native@~0.75.0
            fi
            echo "npx expo install --fix"
            npx expo install --fix # fix the dependencies that are incompatible with the installed expo version
        fi
    else
        install_dependencies_with_retries npm "$DEPENDENCIES"
        if [ -n "$DEV_DEPENDENCIES" ]; then
            install_dependencies_with_retries npm "--save-dev $DEV_DEPENDENCIES"
        fi
    fi
fi

echo "Back to build-system-tests folder"
echo "cd ../../"
cd ../../
