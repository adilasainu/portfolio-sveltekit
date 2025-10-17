<script lang="ts">
  // User input parameters
  let numPages: number = 1;
  let complexity: string = 'medium';
  let customFeatures: number = 0;
  let timelineUrgency: string = 'normal';

  // Calculated cost
  let totalCost: number = 0;
  let error: string = '';

  // Rates
  const complexityRates = {
    low: 50,
    medium: 100,
    high: 150
  };

  const urgencyMultiplier = {
    normal: 1,
    urgent: 1.5,
    veryUrgent: 2
  };

  // Recalculate cost
  function calculateCost() {
    error = '';
    if (numPages <= 0 || customFeatures < 0) {
      error = "Please enter valid positive numbers for pages and features.";
      totalCost = 0;
      return;
    }

    totalCost = (numPages * complexityRates[complexity] + customFeatures * 75) * urgencyMultiplier[timelineUrgency];
  }

  // Initialize calculation
  $: calculateCost();
</script>

<section class="max-w-3xl mx-auto py-20 px-6 md:px-12">
  <h1 class="text-4xl font-bold text-gray-900 mb-8">Service Cost Calculator</h1>
  <p class="text-gray-700 mb-6">
    Estimate the cost of your web development project by adjusting the parameters below.
  </p>

  <div class="space-y-6 bg-gray-50 p-8 rounded-xl shadow-lg">
    <!-- Number of Pages -->
    <div>
      <label class="block text-gray-700 font-medium mb-1">Number of Pages</label>
      <input 
        type="number" 
        min="1" 
        bind:value={numPages} 
        on:input={calculateCost} 
        class="border p-2 rounded w-full"
      />
    </div>

    <!-- Project Complexity -->
    <div>
      <label class="block text-gray-700 font-medium mb-1">Project Complexity</label>
      <select bind:value={complexity} on:change={calculateCost} class="border p-2 rounded w-full">
        <option value="low">Low</option>
        <option value="medium" selected>Medium</option>
        <option value="high">High</option>
      </select>
    </div>

    <!-- Custom Features -->
    <div>
      <label class="block text-gray-700 font-medium mb-1">Custom Features</label>
      <input 
        type="number" 
        min="0" 
        bind:value={customFeatures} 
        on:input={calculateCost} 
        class="border p-2 rounded w-full"
      />
    </div>

    <!-- Timeline Urgency -->
    <div>
      <label class="block text-gray-700 font-medium mb-1">Timeline Urgency</label>
      <select bind:value={timelineUrgency} on:change={calculateCost} class="border p-2 rounded w-full">
        <option value="normal" selected>Normal</option>
        <option value="urgent">Urgent (+50%)</option>
        <option value="veryUrgent">Very Urgent (+100%)</option>
      </select>
    </div>

    <!-- Error -->
    {#if error}
      <p class="text-red-600 font-medium">{error}</p>
    {/if}

    <!-- Total Cost -->
    <p class="text-xl font-bold mt-4">
      Estimated Cost: <span class="text-purple-600">₹{totalCost.toFixed(2)}</span>
    </p>

    <!-- Explanation of Calculation -->
    <div class="mt-4 text-gray-600 text-sm">
      <p>Calculation breakdown:</p>
      <ul class="list-disc pl-5">
        <li>Base cost per page × number of pages (based on complexity)</li>
        <li>Custom features × $75 per feature</li>
        <li>Timeline urgency multiplier applied to total</li>
      </ul>
    </div>
  </div>
</section>
